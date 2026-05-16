# GEMINI PROJECT CONTEXT

## 1. Project Overview
**Name:** Rayvaanah API
**Type:** Backend REST API
**Domain:** Infrastructure & Construction Tech (Rayvaanah).
**Description:** The server-side application powering Rayvaanah's digital presence. It handles client-server communication, security, and email notifications.
**Core Goal:** specific to this codebase, the goal is to provide secure endpoints for the frontend and reliable email delivery (Nodemailer) for client inquiries/tenders.

## 2. Tech Stack & Dependencies
* **Runtime:** Node.js
* **Framework:** Express.js (`^4.18.2`)
* **Language:** JavaScript (CommonJS)
* **Security:**
    * `helmet`: Secure HTTP headers.
    * `express-rate-limit`: Brute-force/DDoS protection.
    * `cors`: Cross-Origin Resource Sharing configuration.
* **Utilities:**
    * `nodemailer`: Email transport service.
    * `dotenv`: Environment variable management.

## 3. Architecture & Project Structure
* **Entry Point:** `server.js`
* **Pattern:** Layered Architecture (Routes -> Controllers -> Services).
* **Recommended Directory Structure:**
    * `/routes`: Defines API endpoints (e.g., `contactRoutes.js`).
    * `/controllers`: Request logic & validation (e.g., `sendEmailController`).
    * `/services`: Business logic & external API calls (e.g., `emailService.js` handling Nodemailer).
    * `/config`: Configuration files (Rate limiters, CORS options, Nodemailer transports).
    * `/middleware`: Custom middleware (Error handling, Authentication).

## 4. Coding Standards
* **Async/Await:** Use modern `async/await` syntax instead of callbacks.
* **Error Handling:**
    * Do not crash the server on errors. Use a global error handling middleware.
    * Return standard HTTP status codes (200 for OK, 400 for Bad Request, 500 for Server Error).
* **Security Rules:**
    * Never commit `.env` files.
    * Ensure `rate-limit` is applied globally or strictly on public POST routes (like contact forms).
    * Validate all incoming `req.body` data before processing.

## 5. Domain Rules (Rayvaanah Context)
* **Email handling:** Since `nodemailer` is a key dependency, ensure email templates (HTML) are professional and reflect Rayvaanah's corporate identity.
* **Reliability:** The API serves an infrastructure company; stability is key. Logs should be clear for debugging deployment issues.

## 6. Development Workflow
* **Starting:** Run `npm start` to launch the server.
* **Env Variables:** Ensure variables for `PORT`, `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` are defined in `.env` before running.