import express from 'express'
import type { Express } from 'express';
import { getConfig } from './config/config';


const app: Express = express();
const { port, host } = getConfig().server;

app.listen(port, host, (): void => {
  console.log(`Server is running at http://${host}:${port}`);
})


