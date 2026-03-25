use dotenv::dotenv;
use std::env;

pub struct Config {
    pub database_url: String,
    #[allow(dead_code)]
    pub secret_key: String,
    pub server_host: String,
    pub server_port: u16,
}

impl Config {
    pub fn from_env() -> Self {
        dotenv().ok();

        let database_url = env::var("DATABASE_URL").expect("DATABASE_URL must be set");
        let secret_key = env::var("SECRET_KEY").expect("SECRET_KEY must be set");
        let server_host = env::var("SERVER_HOST").unwrap_or_else(|_| "127.0.0.1".to_string());
        let server_port = env::var("SERVER_PORT")
            .unwrap_or_else(|_| "5000".to_string())
            .parse()
            .expect("SERVER_PORT must be a valid number");

        Config {
            database_url,
            secret_key,
            server_host,
            server_port,
        }
    }
}
