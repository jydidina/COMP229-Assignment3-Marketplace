# COMP229 Assignment 3 — Online Market Application

**Name:** DinaJY
**Student ID:** 2024111534

Node.js + Express REST APIs + MongoDB (Mongoose ODM) for an Online Marketplace.

## Tech stack
- Node.js 22 / Express 4
- Mongoose 8 (MongoDB)
- cors, ejs

## Database
- Database: `Marketplace`
- Collections:
  - `product` — name (String), description (String), price (Number), quantity (Number), category (String)
  - `categories` — name (String)
- Connection URI: `mongodb://127.0.0.1:27017/Marketplace`

## How to run
1. Start MongoDB on port 27017.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed sample categories and products (optional):
   ```bash
   npm run seed
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open the webpage: <http://localhost:3000>

## REST API endpoints

| Method | URL | Action |
| --- | --- | --- |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by id |
| GET | `/api/products?name=[kw]` | Find products whose name contains `kw` |
| POST | `/api/products` | Add new product |
| PUT | `/api/products/:id` | Update product by id |
| DELETE | `/api/products/:id` | Remove product by id |
| DELETE | `/api/products` | Remove all products |

## Project structure
```
Marketplace/
├── bin/www
├── config/db.js
├── controllers/productController.js
├── models/productModel.js
├── models/categoryModel.js
├── routes/productRoutes.js
├── views/index.ejs
├── scripts/seed.js
└── app.js
```

## GitHub submission
After creating an empty repository on GitHub, push this project:
```bash
git init
git add .
git commit -m "COMP229 Assignment 3: Marketplace Express REST APIs + MongoDB"
git remote add origin https://github.com/<your-account>/<your-repository>.git
git branch -M main
git push -u origin main
```
Then paste the repository link into the assignment Word document (Section 2, GitHub link).
