use actix_web::{web, HttpResponse, Responder};
use serde::{Deserialize, Serialize};
use bcrypt::{hash, verify, DEFAULT_COST};
use jsonwebtoken::{encode, Header, EncodingKey};
use chrono::{Utc, Duration};
use sqlx::PgPool;
use std::env;

use crate::models::User;

#[derive(Deserialize)]
pub struct LoginRequest {
    pub email: String,
    pub password: String,
}

#[derive(Deserialize)]
pub struct RegisterRequest {
    pub email: String,
    pub password: String,
}

#[derive(Deserialize, Serialize)]
pub struct Claims {
    pub sub: String,
    pub exp: usize,
}

#[derive(Serialize)]
pub struct LoginResponse {
    pub token: String,
}

pub async fn login(
    pool: web::Data<PgPool>,
    data: web::Json<LoginRequest>,
) -> impl Responder {
    let user = sqlx::query_as::<_, User>("SELECT * FROM users WHERE email = $1")
        .bind(&data.email)
        .fetch_one(pool.get_ref())
        .await;

    let user = match user {
        Ok(user) => user,
        Err(_) => return HttpResponse::Unauthorized().body("Неверные данные"),
    };

    let valid = verify(&data.password, &user.password).unwrap();
    if !valid {
        return HttpResponse::Unauthorized().body("Неверные данные");
    }

    let secret_key = env::var("SECRET_KEY").expect("SECRET_KEY must be set");
    let expiration = Utc::now()
        .checked_add_signed(Duration::hours(24))
        .unwrap()
        .timestamp() as usize;

    let claims = Claims {
        sub: user.email,
        exp: expiration,
    };

    let token = encode(
        &Header::default(),
        &claims,
        &EncodingKey::from_secret(secret_key.as_ref()),
    )
    .unwrap();

    HttpResponse::Ok().json(LoginResponse { token })
}

pub async fn register(
    pool: web::Data<PgPool>,
    data: web::Json<RegisterRequest>,
) -> impl Responder {
    if data.email.is_empty() || data.password.is_empty() {
        return HttpResponse::BadRequest().body("Заполните все поля!");
    }

    let hashed_password = hash(&data.password, DEFAULT_COST).unwrap();

    let result = sqlx::query("INSERT INTO users (email, password) VALUES ($1, $2)")
        .bind(&data.email)
        .bind(&hashed_password)
        .execute(pool.get_ref())
        .await;

    match result {
        Ok(_) => HttpResponse::Ok().body("Пользователь успешно создан!"),
        Err(_) => HttpResponse::BadRequest().body("Email уже существует"),
    }
}
