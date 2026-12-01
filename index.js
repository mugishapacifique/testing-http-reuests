import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Murakaza neza");
});

app.post("/register", (req, res) => {
  res.sendStatus(201);
});

app.put("/account/mugisha", (req, res) => {
  res.sendStatus(200);
});

app.patch("/account/mugisha", (req, res) => {
  res.sendStatus(200);
});

app.delete("/account/mugisha", (req, res) => {
  res.sendStatus(200);
});

app.listen(port, () => {
  console.log(`server itangiye kuri port ${port}`);
});
