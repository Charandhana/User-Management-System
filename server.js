
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const auth = require("./middleware/auth");

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("User Management API is Running");
});

app.use("/api/users", auth, userRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
