# Hotel Offer Orchestrator

A hotel offer aggregation service built using Node.js, TypeScript, Express, Temporal and Redis.

The application fetches hotel offers from multiple suppliers in parallel, removes duplicate hotels, selects the cheapest available offer and stores the results in Redis for price-based filtering.

## Features

- Fetch hotel offers from two mock suppliers.
- Execute supplier requests in parallel using Temporal workflows.
- Deduplicate hotels by name.
- Select the cheapest offer when a hotel exists in multiple suppliers.
- Store hotel offers in Redis Sorted Sets.
- Filter hotels using minimum and maximum prices.
- Run the complete application using Docker Compose.

## Technology Stack

- Node.js 24
- TypeScript
- Express.js
- Temporal
- Redis
- Docker
- Docker Compose
- Axios

## Project Architecture

```text
Client
  |
  v
Express API
  |
  v
Temporal Workflow
  |
  +-------------------+
  |                   |
  v                   v
Supplier A          Supplier B
  |                   |
  +---------+---------+
            |
            v
     Deduplication
            |
            v
   Cheapest Offer Selection
            |
            v
          Redis
            |
            v
      Filtered Response
```

## Project Structure

```text
hotel-offer-orchestrator/
├── src/
│   ├── activities/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── suppliers/
│   ├── types/
│   ├── workflows/
│   ├── app.ts
│   ├── server.ts
│   └── worker.ts
├── Dockerfile
├── .dockerignore
├── docker-compose.yml
├── .env.example
├── package.json
├── package-lock.json
├── tsconfig.json
├── Hotel-Offer-Orchestrator.postman_collection.json
└── README.md
```

## Requirements

To run this project, install:

- Docker Desktop
- Docker Compose
- Git

For local development, Node.js 24 and npm are also required.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ASHNP1709/hotel-offer-orchestrator.git
cd hotel-offer-orchestrator
```

### 2. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=3000
NODE_ENV=development
TEMPORAL_ADDRESS=localhost:7233
REDIS_URL=redis://localhost:6379
```

### 3. Start the application using Docker

```bash
docker compose build
docker compose up -d
```

### 4. Verify running containers

```bash
docker compose ps
```

The following services should be running:

- API
- Temporal Worker
- Temporal Server
- Redis

### 5. Access the application

API:

http://localhost:3000

Health check:

http://localhost:3000/health

Temporal UI:

http://localhost:8233

## API Endpoints

### Get hotel offers

```http
GET /api/hotels?city=delhi
```

### Filter by minimum price

```http
GET /api/hotels?city=delhi&minPrice=11000
```

### Filter by maximum price

```http
GET /api/hotels?city=delhi&maxPrice=12000
```

### Filter by price range

```http
GET /api/hotels?city=delhi&minPrice=11000&maxPrice=15000
```

### Supplier A mock API

```http
GET /supplierA/hotels?city=delhi
```

### Supplier B mock API

```http
GET /supplierB/hotels?city=delhi
```

### Health check

```http
GET /health
```

## Sample Response

```json
{
  "success": true,
  "city": "delhi",
  "count": 4,
  "filters": {
    "minPrice": null,
    "maxPrice": null
  },
  "hotels": [
    {
      "name": "Taj Palace",
      "price": 10500,
      "supplier": "Supplier B",
      "commissionPct": 9
    },
    {
      "name": "ITC Maurya",
      "price": 11000,
      "supplier": "Supplier A",
      "commissionPct": 8
    },
    {
      "name": "The Oberoi",
      "price": 15000,
      "supplier": "Supplier A",
      "commissionPct": 12
    },
    {
      "name": "The Leela Palace",
      "price": 18000,
      "supplier": "Supplier B",
      "commissionPct": 15
    }
  ]
}
```

## How It Works

1. The client sends a hotel search request to the Express API.
2. The API starts a Temporal workflow.
3. The workflow calls Supplier A and Supplier B activities in parallel.
4. The results from both suppliers are combined.
5. Duplicate hotels are identified using hotel names.
6. When duplicate hotels exist, the cheapest offer is selected.
7. The final results are stored in Redis using a Sorted Set, with hotel prices as scores.
8. Redis returns hotel offers matching the requested price range.
9. The API returns the filtered results to the client.

## Postman Collection

Import `Hotel-Offer-Orchestrator.postman_collection.json` into Postman to test the available API endpoints.

## Stopping the Application

```bash
docker compose down
```
