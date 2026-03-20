const express = require("express");
const bodyParser = require("body-parser");
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

// Temporary storage (dynamic behavior)
let messages = [];

// Routes
app.get("/", (req, res) => {
    res.render("index", { messages });
});

app.post("/add", (req, res) => {
    const msg = req.body.message;
    if (msg) {
        messages.push(msg);
    }
    res.redirect("/");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});