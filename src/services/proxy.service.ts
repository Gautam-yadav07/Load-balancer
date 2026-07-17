import type { Request, Response } from "express";
import { getNextServerService } from "./load-balancer.service.js";
import {proxy} from '../config/proxy.config.js'



export const proxyService = async(req:Request, res:Response)=>{

  const server = await getNextServerService();
  if(!server){
    throw new Error("No server is running");
  }
  console.log("Forwarding to", server.url);

  proxy.web(
    req,
    res,
    {
        target:server.url,
        changeOrigin:true
    },
    (err)=>{

        console.log(err);

        if(res.headersSent) return;

        res.status(500).json({
            success:false,
            message:"Proxy Error"
        });

    }
)

}