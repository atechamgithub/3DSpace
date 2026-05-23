# 3DSpace - MERN Stack 3D Model Viewer

A full-stack web application that allows users to upload, visualize, and manipulate 3D objects (.glb, .gltf) using Three.js. It features user authentication and data persistence using a Node.js/Express backend and MongoDB.

## Features

- **3D Visualization:** Upload `.glb` or `.gltf` files and view them in a 3D environment.
- **Manipulation:** Rotate, zoom, and pan around the 3D object.
- **State Persistence:** Save your preferred camera viewpoint/angle for each model.
- **Authentication:** JWT-based user registration and login.
- **Protected Routes:** Only authenticated users can upload and manage their models.

## Tech Stack

- **Frontend:** React, Vite, React Router, Three.js, React Three Fiber, React Three Drei, Axios.
- **Backend:** Node.js, Express, MongoDB (Mongoose), JSON Web Tokens (JWT), Multer (for file uploads).


# Screenshot
<img width="1882" height="895" alt="Screenshot 2026-05-10 205950" src="https://github.com/user-attachments/assets/2b037e79-9208-4cb3-b654-13d20d00cf04" />
<img width="1888" height="910" alt="Screenshot 2026-05-10 151723" src="https://github.com/user-attachments/assets/82f6eed2-4366-49b4-9228-264b54ffd918" />
<img width="1899" height="922" alt="Screenshot 2026-05-10 151759" src="https://github.com/user-attachments/assets/016a9f64-41af-49bc-acd6-b366b50d3d7e" />


## Local Setup

### Prerequisites
- Node.js installed
- MongoDB running locally (or update the `.env` file with your MongoDB Atlas URI)

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create the `uploads` directory (if not already created):
   ```bash
   mkdir uploads
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   *The server will run on http://localhost:5000*

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on http://localhost:5173 (or similar, check terminal output)*

---

* pointing to your S3 bucket to provide a CDN (faster global loading times) and SSL/HTTPS. Set the default root object to `index.html`, and configure error pages to return `/index.html` with a 200 status code (necessary for React Router).
