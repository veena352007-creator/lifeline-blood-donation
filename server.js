const express = require("express");

const app = express();
const PORT = process.env.PORT||3000;

app.use(express.json());

app.use(express.static(__dirname));

app.get("/api/health", (req, res) => {
    res.json({
        message: "LifeLink server is running!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});