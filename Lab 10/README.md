# Lab 10 | Courses API

Open this folder in the VS Code terminal. Use Node 22.

## Test without a database

```sh
npm ci
npm test
```

Supertest sends a request to the Express app in app.js. Jest checks both HTTP 200 and the JSON body. Only server.js opens a database connection and starts listening for network traffic.

## Run with Docker Compose

```sh
docker compose up --build -d --wait
curl http://localhost:5000/api/health
curl http://localhost:5000/courses
```

The first request returns {"status":"ok"}. The second reads MongoDB. A new database returns an empty array. The API uses mongo as the hostname because localhost inside the API container points to the API itself. MongoDB stores its data in a named volume.

## Run the API image separately

Keep MongoDB running from the previous step and release port 5000.

```sh
docker compose stop api
docker build -t lab10-api .
docker run --rm --network lab10_default -e MONGO_URI=mongodb://mongo:27017/lab10 -p 5000:5000 lab10-api
```

After the listening message, repeat the two curl requests in another terminal. Stop the standalone API with Ctrl+C, then run `docker compose down`.

## Run directly with Node

With a local MongoDB instance on port 27017, run `npm start`. Set PORT or MONGO_URI to use a different port or database. Use sample data only. Course routes allow unauthenticated changes.

## GitHub Actions and Railway

[Lab 10 CI](https://github.com/Rodina761/webDevelopments-lab-submissions-/actions/workflows/lab10.yml) runs on pushes and pull requests to main. The workflow runs npm ci, Jest, Compose and the standalone image in that order.

For Railway, connect main, set the backend root to `/Lab 10`, add MongoDB and set MONGO_URI to `${{MongoDB.MONGO_URL}}` using the database service name. Leave PORT to Railway. Enable Wait for CI and generate a domain. Check /api/health and /courses. Never commit a connection string with credentials.

For the deployment experiment, change the expected status in app.test.js to 201 and push. Check the failed run and verify that the previous deployment stays active in Railway. Restore 200, push and compare the new successful run with the deployed commit.
