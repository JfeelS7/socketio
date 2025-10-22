import { Server as IOServer, Socket } from 'socket.io';
import prisma from './lib/prismaClient';

export function setupSocket(io: IOServer) {
  io.on('connection', (socket: Socket) => {
    console.log('socket connected:', socket.id);

    // juntar numa sala (room)
    socket.on('joinRoom', async ({ roomName, username }) => {
      if (!roomName || !username) return;
      socket.join(roomName);

      // garante room e user no DB
      let room = await prisma.room.findUnique({ where: { name: roomName } });
      if (!room) room = await prisma.room.create({ data: { name: roomName } });

      let user = await prisma.user.findUnique({ where: { username } });
      if (!user) user = await prisma.user.create({ data: { username } });

      // opcional: enviar último 50 msgs
      const messages = await prisma.message.findMany({
        where: { roomId: room.id },
        orderBy: { createdAt: 'asc' },
        include: { user: true },
        take: 50,
      });

      socket.emit('roomMessages', messages);
      socket.to(roomName).emit('userJoined', { username });
    });

    // receber e persistir mensagem
    socket.on('sendMessage', async ({ roomName, username, text }) => {
      try {
        if (!roomName || !username || !text) return;

        const room = await prisma.room.findUnique({ 
          where: {
            name: roomName,
          },
        });
        let user = await prisma.user.findUnique({ where: { username } });

        if (!room || !user) return;

        const message = await prisma.message.create({
          data: {
            text,
            roomId: room.id,
            userId: user.id,
          },
          include: { user: true },
        });

        // broadcast para a sala
        io.to(roomName).emit('newMessage', message);
      } catch (err) {
        console.error('sendMessage error:', err);
      }
    });

    socket.on('disconnect', () => {
      console.log('socket disconnected:', socket.id);
    });
  });
}
