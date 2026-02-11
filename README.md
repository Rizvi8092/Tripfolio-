# Wanderlust (majorproject)

A simple Express/MongoDB web app for creating and reviewing listings (images stored on Cloudinary). This project includes user authentication (Passport), sessions stored in MongoDB, nested reviews, and image uploads via Cloudinary.

## Features

- User signup/login (Passport Local)
- Create / Read / Update / Delete listings with images
- Add and delete reviews on listings (nested routes)
- Image storage via Cloudinary
- Input validation with Joi
- Sessions persisted in MongoDB (using `connect-mongo`)

## Tech Stack

- Node.js (engine: `22.19.0` as specified in `package.json`)
- Express
- MongoDB / Mongoose
- Passport.js (passport-local, passport-local-mongoose)
- Cloudinary for image hosting
- EJS + `ejs-mate` for views

## Getting Started

Clone the repo and install dependencies:

```bash
git clone <repo-url>
cd majorproject
npm install
```

Note: `package.json` specifies `node` engine `22.19.0`. Use a compatible Node.js version (or adjust as needed).

### Environment variables

Create a `.env` file in the project root with the following values (example):

```
ATLASDB_URL=your_mongodb_atlas_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
NODE_ENV=development
```

Environment variables used by the app (collected from the codebase):

- `ATLASDB_URL` — MongoDB connection string used in `app.js` and for sessions
- `SECRET` — session secret used for express-session and connect-mongo
- `CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_API_SECRET` — Cloudinary credentials used in `cloudConfig.js`

### Run the app

Start the server (simple):

```bash
node app.js
```

Or use `nodemon` for development (install globally or use `npx`):

```bash
npx nodemon app.js
```

The app listens on port `8080` by default (see `app.listen(8080, ...)`).

## Project Structure

- `app.js` — main Express application and configuration
- `cloudConfig.js` — Cloudinary config and storage for multer
- `schema.js` — Joi validation schemas for listings and reviews
- `controllers/` — route handlers separated by resource (`listings`, `reviews`, `users`)
- `models/` — Mongoose models (`listing.js`, `review.js`, `user.js`)
- `routes/` — Express routers for listings, reviews, users
- `views/` — EJS templates (layouts, partials, pages)
- `public/` — static assets (CSS, client JS)
- `utils/` — helper utilities (`ExpressError.js`, `wrapAsync.js`)

### Important routes

- `GET /listings` — list all listings
- `GET /listings/new` — form to create a new listing (auth required)
- `POST /listings` — create listing (auth, image upload)
- `GET /listings/:id` — show listing (includes reviews)
- `PUT /listings/:id` — update listing (auth, owner required)
- `DELETE /listings/:id` — delete listing (auth, owner required)
- `POST /listings/:id/reviews` — add a review (auth)
- `DELETE /listings/:id/reviews/:reviewId` — delete review (auth, author required)
- `GET /signup`, `POST /signup` — user registration
- `GET /login`, `POST /login` — user login

## Validation & Security

- Input validation with `Joi` via `schema.js`
- Image uploads handled via `multer` and `multer-storage-cloudinary`
- Sessions stored in MongoDB using `connect-mongo`

## Author

- `MD RIZWAN AKHTAR` (from `package.json`)

## License

This project uses the `ISC` license (see `package.json`).

## Contributing

If you'd like to contribute:

1. Fork the repo
2. Create a feature branch
3. Open a PR with a clear description of your changes

Suggestions: Add a `start` script to `package.json`, add tests, and CI (GitHub Actions).

---

If you'd like, I can (optionally):

- add a `start` and `dev` script to `package.json`
- add a sample `.env.example` to the repo
- open a PR that adds a `Procfile` and `start` scripts for deployment

Feel free to tell me which of these you'd like next.
