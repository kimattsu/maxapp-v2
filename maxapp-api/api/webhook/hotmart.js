import express from 'express';
const router = express.Router();

router.post('/', (req, res) => {
  console.log('Recebido webhook Hotmart:', req.body);
  // Aqui você pode salvar no banco, processar, etc.
  res.status(200).json({ ok: true });
});

export default router; 