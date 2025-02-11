CREATE DATABASE dokan;
USE dokan;
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(255) NOT NULL
);
CREATE TABLE cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT UNIQUE,
    quantity INT DEFAULT 1,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, price, image) VALUES 
("Laptop",89990, "images/laptop.png"),
("Smartphone", 95000, "images/smartphone.png"),
("Headphones", 2999, "images/headphones.png"),
("Smartwatch", 6499, "images/smartwatch.png"),   
("Camera", 51990, "images/camera.png");

SELECT * FROM CART

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fname VARCHAR(50),
  lname VARCHAR(50),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255)
);