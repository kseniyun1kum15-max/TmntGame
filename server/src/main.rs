mod models;
mod handlers;
mod config;
mod db;
mod middleware;

use actix_web::{web, App, HttpServer};
use actix_cors::Cors;

use config::Config;
use handlers::{login, register, protected, get_profile, update_profile};
use middleware::JwtMiddleware;

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    // Load configuration
    let config = Config::from_env();

    // Create database connection pool
    let pool = db::create_pool(&config.database_url)
        .await
        .expect("Failed to create database pool");

    println!("🚀 Server starting on {}:{}", config.server_host, config.server_port);

    // Start HTTP server
    HttpServer::new(move || {
        let cors = Cors::permissive();

        App::new()
            .wrap(cors)
            .app_data(web::Data::new(pool.clone()))
            .route("/login", web::post().to(login))
            .route("/register", web::post().to(register))
            .route("/protected", web::get().to(protected))
            .service(
                web::scope("/user")
                    .wrap(JwtMiddleware)
                    .route("/profile", web::get().to(get_profile))
                    .route("/profile", web::put().to(update_profile))
            )
    })
    .bind((config.server_host.as_str(), config.server_port))?
    .run()
    .await
}
