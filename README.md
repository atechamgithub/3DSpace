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

## Deployment to AWS

To host this application on AWS, you can use a combination of EC2 (for the backend), S3 + CloudFront (for the frontend), and MongoDB Atlas (or DocumentDB/EC2-hosted MongoDB).

### 1. Database (MongoDB)
It is highly recommended to use **MongoDB Atlas** for a managed, highly available database. 
1. Create a free cluster on MongoDB Atlas.
2. Get your connection string.
3. Update the `MONGODB_URI` in your backend environment variables to this connection string.

### 2. Backend (Node.js/Express) on EC2
1. Launch an **Ubuntu EC2 instance** on AWS.
2. Configure the Security Group to allow inbound traffic on ports 22 (SSH), 80 (HTTP), 443 (HTTPS), and 5000 (if bypassing reverse proxy temporarily).
3. SSH into the instance and install Node.js and PM2:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   sudo npm install -g pm2
   ```
4. Clone your repository or copy your `backend` folder to the instance.
5. Run `npm install` inside the `backend` folder.
6. Create an `.env` file on the server with `PORT=5000`, `MONGODB_URI="..."`, and `JWT_SECRET="..."`.
7. Start the server with PM2:
   ```bash
   pm2 start server.js --name "3d-backend"
   ```
8. (Optional but recommended) Set up **Nginx** as a reverse proxy to route traffic from port 80 to port 5000, and secure it with Let's Encrypt SSL.

### 3. File Storage (AWS S3) - Optional Enhancement
Currently, 3D models are saved locally in the `backend/uploads` folder. For a production AWS environment, it is better to upload these files directly to an **S3 Bucket**:
1. Create an S3 Bucket and configure CORS.
2. Modify the backend `multer` configuration to use `multer-s3` and the `aws-sdk`.
3. Save the S3 URL in the database instead of the local file path.

### 4. Frontend (React) on S3 & CloudFront
1. In your `frontend` directory, ensure API endpoints point to your deployed EC2 backend URL (e.g., `https://api.yourdomain.com`).
2. Run `npm run build` to generate the production bundle in the `dist` folder.
3. Create an **S3 Bucket** on AWS (e.g., `my-3d-app-frontend`) and enable "Static website hosting".
4. Upload the contents of the `dist` folder to this S3 bucket.
5. Set the bucket policy to allow public read access.
6. (Optional) Create a **CloudFront Distribution** pointing to your S3 bucket to provide a CDN (faster global loading times) and SSL/HTTPS. Set the default root object to `index.html`, and configure error pages to return `/index.html` with a 200 status code (necessary for React Router).
