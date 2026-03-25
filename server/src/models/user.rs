use sqlx::FromRow;

#[derive(FromRow)]
pub struct User {
    #[allow(dead_code)]
    pub id: i32,
    pub email: String,
    pub password: String,
}
