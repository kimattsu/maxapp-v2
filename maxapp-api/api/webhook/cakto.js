import express from 'express';
const router = express.Router();

router.post('/', (req, res) => {
  console.log('Recebido webhook Cakto:', req.body);
  res.status(200).json({ ok: true });
});

export default router; 