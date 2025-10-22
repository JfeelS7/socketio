import express from 'express';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api';
import { setupSocket } from './socket';

dotenv.config();
const PORT = process.env.PORT ?? 4000;

const app = express();
app.use(cors());
app.use(express.json());

// rotas REST
app.use('/api', apiRoutes);

// servidor http + socket.io
const httpServer = http.createServer(app);
const io = new IOServer(httpServer, {
  cors: {
    origin: '*', // em produção especifique origem
    methods: ['GET', 'POST'],
  },
});

setupSocket(io);

httpServer.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
