# Zerodha Clone

A full-stack Zerodha-inspired stock trading platform built with React, Vite, Node.js, Express, MongoDB, and Mongoose. The project is split into a public landing website, an authenticated trading dashboard, and a backend API.

🔗 **Live Demo:** [Click here to view](https://zealous-alignment-production-5207.up.railway.app/)

---

## Project Structure

```text
STOCK_TRADING_PLATFORM/
|-- backend/      # Express API, MongoDB models, authentication, orders
|-- frontend/     # Public Zerodha-style landing pages and auth screens
|-- Dashboard/    # Authenticated trading dashboard
`-- README.md
```

## Features Implemented

### Public Frontend

- Zerodha-style landing page.
- Navigation bar and footer.
- Home, About, Products, Pricing, Support, Signup, Login, and 404 pages.
- Signup form with username, email, and password fields.
- Login form with email and password fields.
- Authenticated users are redirected to the dashboard.
- Existing logged-in users are detected from the browser cookie.

### Authentication

- User signup with MongoDB persistence.
- Password hashing using `bcryptjs`.
- User login with password validation.
- JWT token creation.
- Cookie-based authentication.
- Logged-in user API endpoint.
- Logout endpoint that clears the auth cookie.
- Dashboard route protection by checking the logged-in user.

### Trading Dashboard

- Protected dashboard available only after login.
- Top bar with NIFTY 50 and SENSEX display sections.
- Sidebar-style watchlist.
- Watchlist fetched from the backend.
- Watchlist search input UI.
- Buy and sell action windows from watchlist items.
- Buy order placement with stock name, quantity, price, and mode.
- Sell order flow that removes the stock from watchlist and records a sell order.
- Orders page showing placed buy/sell orders.
- Holdings page showing quantity, average cost, LTP, current value, P&L, net change, and day change.
- Positions page showing product, instrument, quantity, average price, LTP, P&L, and change.
- Funds page with equity margin, available cash, used margin, pay-in, exposure, collateral, and commodity account UI.
- Apps page route.
- Profile avatar using the logged-in user's username.
- Profile dropdown with logout.

### Charts and Data Visualization

- Doughnut chart for watchlist stock prices.
- Vertical bar chart for holdings.
- Chart rendering using `chart.js` and `react-chartjs-2`.

### Backend API

- Express server with CORS and cookie support.
- MongoDB connection using Mongoose.
- Models for users, holdings, positions, watchlist, and orders.
- API endpoints for:
  - Auth signup
  - Auth login
  - Auth logout
  - Fetch logged-in user
  - Fetch all holdings
  - Fetch all positions
  - Fetch all watchlist stocks
  - Fetch all orders
  - Create a new order
  - Sell/delete a watchlist stock and create a sell order

## Tech Stack

- React
- Vite
- React Router
- Axios
- Material UI
- Chart.js
- React Chart.js 2
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs
- cookie-parser
- dotenv
- CORS

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database connection string

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
TOKEN_KEY=your_jwt_secret
FRONTEND_URL=http://localhost:5173
DASHBOARD_URL=http://localhost:5174
```

Start the backend server:

```bash
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/`:

```env
VITE_API_URL=http://localhost:3000
VITE_DASHBOARD_URL=http://localhost:5174
```

Start the frontend:

```bash
npm run dev
```

### Dashboard Setup

```bash
cd Dashboard
npm install
```

Create a `.env` file inside `Dashboard/`:

```env
VITE_API_URL=http://localhost:3000
VITE_FRONTEND_URL=http://localhost:5173
```

Start the dashboard:

```bash
npm run dev
```

## Main Routes

### Frontend Routes

- `/`
- `/home`
- `/signup`
- `/login`
- `/about`
- `/products`
- `/pricing`
- `/support`

### Dashboard Routes

- `/`
- `/orders`
- `/holdings`
- `/positions`
- `/funds`
- `/apps`

### Backend Routes

- `GET /`
- `POST /auth/signup`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`
- `GET /allHoldings`
- `GET /allPositions`
- `GET /allwatchlist`
- `GET /allOrders`
- `POST /newOrder`
- `DELETE /order/:id`

## Notes

- This is a learning project inspired by Zerodha's UI and trading dashboard flow.
- The app uses cookies for authentication, so frontend, dashboard, and backend URLs must match the CORS and environment variable configuration.
- Some market values are static or database-driven mock values and are not connected to live market data.
