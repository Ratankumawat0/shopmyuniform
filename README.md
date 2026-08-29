# ShopMyUniform

A simple MERN uniform shopping application with product search, cart, orders, and an AI assistant that uses real MongoDB product data.

## Technology Stack
- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- AI API (OpenAI-compatible endpoint)

## Setup
1. Install Node.js 18+.
2. Run `npm install` in the root.
3. Run `npm run install-all`.
4. Copy `server/.env.example` to `server/.env` and add your MongoDB and AI credentials.
5. Start both apps with `npm run dev`.

Frontend: http://localhost:5173
Backend: http://localhost:5000

## Environment Variables
`MONGO_URI` - MongoDB connection string
`AI_API_KEY` - API key for the AI provider
`AI_BASE_URL` - OpenAI-compatible API base URL
`AI_MODEL` - model name
`PORT` - backend port

## Database Structure
### Product
name, description, category, price, sizes, colors, stock, image, school, createdAt

### Order
items, totalAmount, shippingAddress, status, createdAt

## API Endpoints
- GET `/api/products`
- GET `/api/products/:id`
- POST `/api/products`
- POST `/api/orders`
- POST `/api/ai/chat`
- GET `/api/health`

## AI Architecture
React AI chat -> `/api/ai/chat` -> product search in MongoDB -> AI service -> response.

The backend first searches real products using the user's message, then provides matching product information to the AI model. If no AI key is configured, the endpoint still returns a useful database-based fallback response.

## Local Run
From the project root:
```bash
npm install
npm run install-all
npm run dev
```

To seed sample products:
```bash
npm run seed --prefix server
```
