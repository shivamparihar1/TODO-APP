const express = require("express");
const cookieParser = require("cookie-parser");
const session = require("express-session");

const app = express();

// Routes & Middleware
const todoRoutes = require("./routes/todo.routes.js");
const userRoutes = require("./routes/user.routes.js");
const showLog = require("./middleware/log.middleware");

app.use(showLog);
//  Middlewares
app.use(express.json());
app.use(cookieParser());
//  Session (IMPORTANT: routes se pehle)
app.use(session({

    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
}));


//  Cookie Routes
app.get("/set-cookie", (req, res) => {
    res.cookie("name", "user-1");
    res.send("Cookie has been set");
});

app.get("/get-cookie", (req, res) => {
    const name = req.cookies.name;
    res.send(`Cookie value: ${name}`);
});

//  Auth Routes
app.post("/login", (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).send("Username is required");
    }

    req.session.user = username;
    res.send("User logged in");
});

app.get("/profile", (req, res) => {
    if (!req.session.user) {
        return res.status(401).send("User not logged in");
    }

    res.send(`Welcome, ${req.session.user}`);
});

app.get("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send("Logout failed");
        }
        res.send("User logged out");
    });
});

//  Todo Routes
app.use("/api/todos", todoRoutes);
app.use("/api/users", userRoutes);

//  Export app
module.exports = app;