import { servers } from "../config/servers.js";

let currentServer = 0;
export const getNextServerService = async()=>{
  
  const healthyServer = servers.filter(server=> server.isHealthy)

  if(healthyServer.length ===0){
    throw new Error("Server is not running");
  }

  const server = healthyServer[currentServer];

   currentServer = (currentServer+1) % healthyServer.length;

  return server;

}