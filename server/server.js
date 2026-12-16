const express = require("express");
const cors = require("cors");
const path = require("path");

// Load environment variables
require("dotenv").config({
    path: path.join(__dirname, "..", ".env")
});

const { Resend } = require("resend");
const pool = require("./db");

const app = express();

const resend = new Resend(process.env.RESEND_API_KEY);

const PORT = process.env.PORT || 3000;
const OWNER_EMAIL = "solcambel610@gmail.com";

// Middleware
app.use(cors());
app.use(express.json());

// Escape HTML content in email notifications
function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// Test backend
app.get("/", (req, res) => {
    res.send("Sol Portfolio API is running!");
});

// Contact form endpoint
app.post("/api/contact", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Validate input
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof message !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !message.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please complete all fields."
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanMessage = message.trim();

        // Save message to PostgreSQL
        await pool.query(
            `INSERT INTO messages (name, email, message)
             VALUES ($1, $2, $3)`,
            [cleanName, cleanEmail, cleanMessage]
        );

        console.log("Message saved to PostgreSQL!");

        // Send email notification through Resend
        try {
            const { data, error } = await resend.emails.send({
                from: "Sol Portfolio <onboarding@resend.dev>",
                to: [OWNER_EMAIL],
                replyTo: cleanEmail,
                subject: `New portfolio enquiry from ${cleanName}`,
                html: `
                    <div style="font-family: Arial, sans-serif; padding: 20px;">
                        <h2 style="color: #d4a017;">
                            New Portfolio Enquiry
                        </h2>

                        <p>You have received a new message from your portfolio.</p>

                        <hr>

                        <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
                        <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>

                        <p><strong>Message:</strong></p>

                        <p style="white-space: pre-wrap;">
                            ${escapeHtml(cleanMessage)}
                        </p>

                        <hr>

                        <p style="color: #777;">
                            Sent through Sol's Portfolio Website.
                        </p>
                    </div>
                `
            });

            if (error) {
                throw new Error(error.message);
            }

            console.log("Email notification sent!", data.id);

            return res.status(201).json({
                success: true,
                message: "Your message has been received and an email notification was sent."
            });

        } catch (emailError) {
            console.error(
                "Email notification failed:",
                emailError.message
            );

            return res.status(201).json({
                success: true,
                message: "Your message was saved, but the email notification could not be sent."
            });
        }

    } catch (error) {
        console.error("Contact form error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
});

// Start server and keep a reference to it
const server = app.listen(PORT, "0.0.0.0", () => {
    console.log("----------------------------------");
    console.log("SOL PORTFOLIO BACKEND");
    console.log("----------------------------------");
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("PostgreSQL: Connected when queried");
    console.log("Resend: Initialized");
    console.log("Server is listening for requests...");
    console.log("----------------------------------");
});

// Explicitly keep the server referenced by Node's event loop
server.ref();

// Diagnose server errors
server.on("error", (error) => {
    console.error("SERVER ERROR:", error.message);
});

server.on("close", () => {
    console.log("WARNING: The server has been closed!");
});

// Diagnose unexpected process exit
process.on("beforeExit", (code) => {
    console.log("WARNING: Node.js event loop is empty. Exit code:", code);
});

process.on("exit", (code) => {
    console.log("Node.js process exiting. Exit code:", code);
});