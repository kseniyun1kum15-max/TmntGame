use actix_web::{web, HttpRequest, HttpResponse, Responder, HttpMessage};
use jsonwebtoken::{decode, DecodingKey, Validation};
use std::env;
use sqlx::PgPool;
use crate::models::user::{User, UpdateProfileRequest};
use crate::handlers::auth::Claims;
use crate::middleware::AuthenticatedUser;

pub async fn protected(req: HttpRequest) -> impl Responder {
    let auth_header = req.headers().get("Authorization");

    if auth_header.is_none() {
        return HttpResponse::Unauthorized().body("No token");
    }

    let token = auth_header
        .unwrap()
        .to_str()
        .unwrap()
        .replace("Bearer ", "");

    let secret_key = env::var("SECRET_KEY").expect("SECRET_KEY must be set");
    let decoded = decode::<Claims>(
        &token,
        &DecodingKey::from_secret(secret_key.as_ref()),
        &Validation::default(),
    );

    match decoded {
        Ok(data) => HttpResponse::Ok().body(format!("Hello {}", data.claims.sub)),
        Err(_) => HttpResponse::Unauthorized().body("Invalid token"),
    }
}

pub async fn get_profile(
    req: HttpRequest,
    pool: web::Data<PgPool>,
) -> HttpResponse {
    let user_id = match req.extensions().get::<AuthenticatedUser>() {
        Some(auth_user) => auth_user.user_id,
        None => return HttpResponse::Unauthorized().json(serde_json::json!({
            "error": "Unauthorized"
        })),
    };

    match sqlx::query_as::<_, User>(
        "SELECT id, email, password, avatar_url FROM users WHERE id = $1"
    )
    .bind(user_id)
    .fetch_one(pool.get_ref())
    .await
    {
        Ok(user) => HttpResponse::Ok().json(serde_json::json!({
            "id": user.id,
            "email": user.email,
            "avatar_url": user.avatar_url,
            "username": user.username,
            "currency": user.currency
        })),
        Err(_) => HttpResponse::NotFound().json(serde_json::json!({
            "error": "User not found"
        })),
    }
}

pub async fn update_profile(
    req: HttpRequest,
    pool: web::Data<PgPool>,
    body: web::Json<UpdateProfileRequest>,
) -> HttpResponse {
    let user_id = match req.extensions().get::<AuthenticatedUser>() {
        Some(auth_user) => auth_user.user_id,
        None => return HttpResponse::Unauthorized().json(serde_json::json!({
            "error": "Unauthorized"
        })),
    };

    match sqlx::query(
        "UPDATE users SET avatar_url = $1 WHERE id = $2"
    )
    .bind(&body.avatar_url)
    .bind(user_id)
    .execute(pool.get_ref())
    .await
    {
        Ok(_) => HttpResponse::Ok().json(serde_json::json!({
            "message": "Profile updated successfully"
        })),
        Err(e) => HttpResponse::InternalServerError().json(serde_json::json!({
            "error": format!("Failed to update profile: {}", e)
        })),
    }
}
