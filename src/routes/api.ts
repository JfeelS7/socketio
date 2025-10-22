import { Router } from 'express';
import prisma from '../lib/prismaClient';

const router = Router();

// criar usuário (simples)
router.post('/users', async (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'username required' });
  try {
    const user = await prisma.user.create({ data: { username } });
    res.json(user);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// listar salas
router.get('/rooms', async (req, res) => {
  const rooms = await prisma.room.findMany();
  res.json(rooms);
});

// listar últimas mensagens de uma sala
router.get('/rooms/:name/messages', async (req, res) => {
  const name = req.params.name;
  const room = await prisma.room.findUnique({ where: { name } });
  if (!room) return res.status(404).json({ error: 'Room not found' });

  const messages = await prisma.message.findMany({
    where: { roomId: room.id },
    include: { user: true },
    orderBy: { createdAt: 'asc' },
    take: 200,
  });

  res.json(messages);
});

export default router;
