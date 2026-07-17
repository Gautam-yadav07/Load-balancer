import express from 'express';

import loadBalancerRoute from "./routes/load-balancer.route.js"
import { proxyController } from './controllers/proxy.controller.js';

const app = express()

app.use(express.json())


app.use("/health", (req, res) => {
  res.status(200).send("OK")
})

// app.use("/", loadBalancerRoute)
app.use(proxyController)

export default app;