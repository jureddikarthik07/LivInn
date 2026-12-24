# LivInn

**LivInn** is a full-stack property listing web application that allows users to discover, create, edit, and review stays with interactive maps and cloud-based image uploads.

---

## Features

- **Property Listings (CRUD):** Browse, create, update, and delete property listings with pricing, location, and descriptions.
- **User Authentication & Authorization:** Secure signup, login, and session management powered by Passport.js, with route protection ensuring only owners can edit or delete their listings and reviews.
- **Image Uploads:** Seamless cloud image storage and optimization using Cloudinary.
- **Interactive Maps:** Location visualization powered by Mapbox.
- **Reviews & Ratings:** Logged-in users can post and manage reviews on listings.
- **Data Validation & Error Handling:** Server-side request validation with schema definitions and centralized error handling.

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)
- **Templating & Styling:** EJS, CSS
- **Authentication:** Passport.js
- **Media Storage:** Cloudinary (`cloudConfig.js`)
- **Maps:** Mapbox
- **Deployment:** Render

---

## Project Structure

```text
LivInn/
├── controllers/      # Route handler logic
├── init/             # Database seeding / initialization scripts
├── models/           # Mongoose schemas and models
├── public/           # Static assets (CSS, client-side JS, images)
├── routes/           # Express route definitions
├── utils/            # Helper utilities and error wrappers
├── views/            # EJS templates
├── app.js            # Main application entry point
├── cloudConfig.js    # Cloudinary configuration
├── middleware.js     # Auth and validation middleware
├── schema.js         # Request validation schemas
└── package.json      # Dependencies and scripts
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB Atlas account (or local MongoDB instance)
- Cloudinary account
- Mapbox access token

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/jureddikarthik07/LivInn.git
   cd LivInn
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory and add the following:
   ```env
   ATLASDB_URL=your_mongodb_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   MAP_TOKEN=your_mapbox_access_token
   ```

4. **Start the server**
   ```bash
   node app.js
   ```
   Open your browser and navigate to `http://localhost:8080/listings` (or your configured port).

---

## Live Demo

[https://livinn-qjac.onrender.com](https://livinn-qjac.onrender.com)

---

## Author

**Jureddi Karthik** — [@jureddikarthik07](https://github.com/jureddikarthik07)
