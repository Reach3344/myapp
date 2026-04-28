
import express from 'express';
import db from './db.js';

const app = express();  
app.use(express.json());

// Get all users
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(results);
    });
});

// Create a new user
app.post("/users", (req, res) => {
    const name = req.body.name;

    db.query("INSERT INTO users (name) VALUES (?)", [name], (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.status(201).json({ 
            id: results.insertId, 
            name: name });
    });
});

// Update a user
app.put("/users/:id", (req, res) => {
    const id = req.params.id;
    const name = req.body.name;

    db.query("UPDATE users SET name = ? WHERE id = ?", [name, id], (err) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json({ message: "User updated" });
    });
    
});

// Delete a user
app.delete("/users/:id", (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM users WHERE id = ?", [id], (err) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json({ message: "User deleted" });
    });
});



app.listen(3000, () => {
    console.log("server running on port: http://localhost:3000");
});

