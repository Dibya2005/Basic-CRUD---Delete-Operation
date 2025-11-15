const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();
app.use(express.static("public"));

// FETCH USERS
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, results) => {
        if (err) return res.json([]);
        res.json(results);
    });
});

// DELETE USER
app.get("/delete", (req, res) => {
    const id = req.query.id;

    const query = "DELETE FROM users WHERE id = ?";
    db.execute(query, [id], (err, result) => {
        if (err) return res.send("Error deleting user.");

        if (result.affectedRows === 0) {
            return res.send("User not found!");
        }

        res.send("<h2>User deleted successfully!</h2><br><a href='/'>Go Back</a>");
    });
});

// HOME PAGE 
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/index.html"));
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
