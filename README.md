# LitScape: Discovering Cities Through Books

![LitScape Interface](./public/img/screenshot.png) ## Project Objective
LitScape is an interactive, Single-Page Application (SPA) designed for literature enthusiasts to explore global cities through the books set within them. The platform features a cozy "booknook" aesthetic and allows users to browse over 1,000 curated literary works or submit their own book recommendations to a live database. 

Built entirely with Vanilla JavaScript on the frontend and Node.js/Express with the native MongoDB driver on the backend, this project strictly adheres to ES Modules architecture and avoids all template engines and ORMs.

## Author
**Ananya L N Simha** Northeastern University - MSCS

## Technical Architecture
* **Frontend:** HTML5, CSS3 Modules (Layout, Typography, Components), Vanilla JavaScript (ES6+).
* **Backend:** Node.js, Express.js.
* **Database:** MongoDB Atlas (Native Driver, >1,000 records).
* **Tooling:** ESLint, Prettier.
* **License:** MIT

## Instructions to Build & Run Locally

1. **Clone the repository:**
   \`\`\`bash
   git clone <repo-url>
   cd litscape
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Environment Setup:**
   Create a `.env` file in the root directory and add your MongoDB connection string:
   \`\`\`text
   PORT=3000
   MONGO_URL=your_direct_mongodb_connection_string_here
   \`\`\`

4. **Run the server:**
   \`\`\`bash
   npm run dev
   \`\`\`
   The application will be available at `http://localhost:3000`.