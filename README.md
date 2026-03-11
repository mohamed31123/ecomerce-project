# 🛒 E-Commerce REST API
> Built with **Spring Boot 3.2** | **MySQL** | **Swagger UI** | **Java 21**

---

## 🗂️ Project Architecture

```
ecommerce-api/
├── src/main/java/com/ecommerce/
│   ├── EcommerceApiApplication.java      ← Entry point
│   │
│   ├── config/
│   │   └── SwaggerConfig.java            ← Swagger/OpenAPI setup
│   │
│   ├── entity/                           ← JPA Entities (DB tables)
│   │   ├── Category.java
│   │   ├── Product.java
│   │   ├── User.java
│   │   ├── Order.java
│   │   └── OrderItem.java
│   │
│   ├── dto/                              ← Data Transfer Objects
│   │   ├── CategoryRequest / Response
│   │   ├── ProductRequest / Response
│   │   ├── UserRequest / Response
│   │   └── OrderRequest / Response / OrderItemRequest / OrderItemResponse
│   │
│   ├── repository/                       ← Spring Data JPA Interfaces
│   │   ├── CategoryRepository.java
│   │   ├── ProductRepository.java
│   │   ├── UserRepository.java
│   │   └── OrderRepository.java
│   │
│   ├── service/                          ← Service Interfaces
│   │   ├── CategoryService.java
│   │   ├── ProductService.java
│   │   ├── UserService.java
│   │   └── OrderService.java
│   │
│   ├── serviceImpl/                      ← Business Logic Implementation
│   │   ├── CategoryServiceImpl.java
│   │   ├── ProductServiceImpl.java
│   │   ├── UserServiceImpl.java
│   │   └── OrderServiceImpl.java
│   │
│   ├── controller/                       ← REST Controllers
│   │   ├── CategoryController.java
│   │   ├── ProductController.java
│   │   ├── UserController.java
│   │   └── OrderController.java
│   │
│   └── exception/                        ← Error Handling
│       ├── GlobalExceptionHandler.java
│       ├── ResourceNotFoundException.java
│       └── BadRequestException.java
│
└── src/main/resources/
    └── application.properties            ← DB & Swagger config
```

---

## 🔄 Request Flow (Layered Architecture)

```
HTTP Request
    ↓
[Controller]  ← Handles HTTP, validates input, returns response
    ↓
[Service Interface]  ← Defines the contract
    ↓
[ServiceImpl]  ← Business logic lives here
    ↓
[Repository]  ← Talks to the database (Spring Data JPA)
    ↓
[Entity/MySQL]  ← Persisted data
```

---

## 🗄️ Database Schema (Auto-created by Hibernate)

```
categories          products               users
──────────          ──────────             ──────
id (PK)             id (PK)                id (PK)
name                name                   full_name
description         description            email
                    price                  password
                    stock                  phone
                    image_url              address
                    category_id (FK)

orders              order_items
──────              ───────────
id (PK)             id (PK)
user_id (FK)        order_id (FK)
order_date          product_id (FK)
status              quantity
total_amount        unit_price
shipping_address
```

---

## 🚀 How to Run

### 1. Prerequisites
- Java 21+
- Maven 3.8+
- MySQL 8+

### 2. Setup MySQL
```sql
CREATE DATABASE ecommerce_db;
```

### 3. Configure credentials
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 4. Run the app
```bash
mvn spring-boot:run
```

---

## 📖 API Endpoints

### 🏷️ Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/categories | Create category |
| GET | /api/categories | Get all categories |
| GET | /api/categories/{id} | Get by ID |
| PUT | /api/categories/{id} | Update |
| DELETE | /api/categories/{id} | Delete |

### 📦 Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/products | Create product |
| GET | /api/products | Get all products |
| GET | /api/products/{id} | Get by ID |
| GET | /api/products/category/{id} | Get by category |
| GET | /api/products/search?name= | Search by name |
| PUT | /api/products/{id} | Update |
| DELETE | /api/products/{id} | Delete |

### 👤 Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/users | Register user |
| GET | /api/users | Get all users |
| GET | /api/users/{id} | Get by ID |
| PUT | /api/users/{id} | Update |
| DELETE | /api/users/{id} | Delete |

### 🛒 Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders | Place order |
| GET | /api/orders | Get all orders |
| GET | /api/orders/{id} | Get by ID |
| GET | /api/orders/user/{userId} | Get user's orders |
| PATCH | /api/orders/{id}/status | Update status |
| PATCH | /api/orders/{id}/cancel | Cancel order |

---

## 🌐 Swagger UI

After starting the app, visit:
```
http://localhost:8080/swagger-ui.html
```

API Docs (JSON):
```
http://localhost:8080/api-docs
```

---

## 🔑 Key Concepts Demonstrated

| Concept | Where |
|---------|-------|
| `@RestController` | All controllers |
| `@Service` / Interface + Impl pattern | service + serviceImpl |
| `@Repository` (Spring Data JPA) | repository package |
| `@Entity` / `@Table` | entity package |
| `@OneToMany` / `@ManyToOne` | Order ↔ OrderItem, Category ↔ Product |
| `@Valid` + Bean Validation | Request DTOs |
| `@RestControllerAdvice` | GlobalExceptionHandler |
| Swagger `@Tag` / `@Operation` | All controllers |
| `@Transactional` | OrderServiceImpl |
