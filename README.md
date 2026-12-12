# Vortex

Vortex is a full-stack online electronics store built as an AWP project by **Farrukh Shahid** and **Affan**. We both worked on the frontend and the backend.

Users can browse electronics products by category, add items to the cart, place an order with Cash on Delivery, and track their order using an Order ID. The project also includes dark mode, a contact form, and an admin dashboard.

## Screenshots

### Home

![Vortex home page](screenshots/home.png)

### Shop

![Vortex shop page](screenshots/shop.png)

### Cart and Checkout

![Vortex cart and checkout](screenshots/cart-checkout.png)

### Order Tracking

![Vortex order tracking](screenshots/order-tracking.png)

## Features

- Home page with featured products and shop by category
- Shop page with category filtering
- Product listing from MongoDB through REST APIs
- Cart with add, remove, quantity update, and clear cart
- Checkout with Cash on Delivery
- Order ID generation and order tracking
- Contact form saved in MongoDB
- Dark mode
- Admin login and dashboard for carts, orders, and contact messages
- Product seed data for 8 electronics products

## Tech Stack

**Frontend**

- React
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

## Project Structure

```text
vortex/
|-- backend/
|   |-- cart.js
|   |-- contact.js
|   |-- db.js
|   |-- index.js
|   |-- order.js
|   |-- product.js
|   |-- seed.js
|   |-- .env.example
|   `-- package.json
|-- frontend/
|   |-- public/
|   |-- src/
|   |-- .env.example
|   |-- index.html
|   |-- package.json
|   `-- vite.config.js
|-- screenshots/
|-- .gitignore
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB running locally, or a MongoDB Atlas connection string

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <repository-folder>
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder. You can copy `.env.example` and update the values:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/vortex
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change-this-password
FRONTEND_URL=http://localhost:5173,http://127.0.0.1:5173
```

Start the backend:

```bash
npm start
```

The backend runs on `http://localhost:3000` by default. On startup, it connects to MongoDB and adds the sample products if they do not already exist.

### 3. Set up the frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` folder. You can copy `.env.example`:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/products` | Get all products |
| GET | `/cart/:cartId` | Get cart items |
| POST | `/cart/:cartId` | Add a product to the cart |
| PUT | `/cart/:cartId/:id` | Update cart item quantity |
| DELETE | `/cart/:cartId/:id` | Remove one cart item |
| DELETE | `/cart/:cartId` | Clear the cart |
| POST | `/orders` | Place an order |
| GET | `/orders/:orderId` | Track an order |
| POST | `/contacts` | Save a contact message |
| POST | `/admin/data` | Get admin dashboard data after login |

## Notes

- Payment is Cash on Delivery only.
- The admin password must be set in `backend/.env`. Do not commit the real `.env` file.
- This is a student project and is not intended for production use without further security and account features.

## Authors

- Farrukh Shahid
- Affan

Both authors worked on the frontend and backend.
