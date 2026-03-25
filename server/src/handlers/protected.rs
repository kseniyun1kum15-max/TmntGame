use actix_web::{HttpRequest, HttpResponse, Responder};
use jsonwebtoken::{decode, DecodingKey, Validation};
use std::env;

use crate::handlers::auth::Claims;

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
