const express = require("express");
const app = express();

app.get("/", (req, res) => res.json({ ok: true, service: "node-demo" }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`node-demo listening on ${port}`)); 
