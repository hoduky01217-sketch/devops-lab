const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get("/", (req, res) => {
  res.send('devops-lab is running');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
