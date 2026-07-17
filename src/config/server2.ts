import express, { type Request, type Response } from 'express';

const app = express();


app.use("/", (req, res) => {
  res.status(200).send("Response send from server 1");
})

app.listen(3002, () => {
  console.log("Server running on port 3002")
})