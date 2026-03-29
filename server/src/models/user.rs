use sqlx::FromRow;
use serde::{Deserialize, Serialize};

#[derive(FromRow, Serialize, Deserialize)]
pub struct User {
    #[allow(dead_code)]
    pub id: i32,
    pub email: String,
    pub password: String,
    pub avatar_url: Option<String>,
    pub username: String,
    pub currency: i32,
}

#[derive(Deserialize)]
pub struct UpdateProfileRequest {
    pub avatar_url: Option<String>,
    pub username: Option<String>,
}