const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

function logger(req, res, next) {
    console.log(req.method, req.url);
    next();
}
app.use(logger);

app.get("/users", (req, res) => {
    res.json({ message: "All users", filters: req.query });
});

app.get("/users/:id", (req, res) => {
    res.status(200).json({ id: req.params.id });
});

app.post("/users", (req, res) => {
    const { name, email } = req.body;
    if (!name || !email)
        return res.status(400).json({ message: "Fields required" });
    res.status(201).json({ name, email });
});

app.put("/users/:id", (req, res) => res.json({ message: "Replaced" }));
app.patch("/users/:id", (req, res) => res.json({ message: "Updated" }));
app.delete("/users/:id", (req, res) => res.json({ message: "Deleted" }));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});