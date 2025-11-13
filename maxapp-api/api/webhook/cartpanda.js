import express from 'express';
const router = express.Router();

router.post('/', (req, res) => {
  console.log('Recebido webhook Cartpanda:', req.body);
  res.status(200).json({ ok: true });
});

export default router; 