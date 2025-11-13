import express from 'express';
import hotmart from './webhook/hotmart.js';
import eduzz from './webhook/eduzz.js';
import kiwify from './webhook/kiwify.js';
import perfectpay from './webhook/perfectpay.js';
import cartpanda from './webhook/cartpanda.js';
import cakto from './webhook/cakto.js';
import kirvano from './webhook/kirvano.js';
import lastlink from './webhook/lastlink.js';
import authRouter, { authMiddleware } from './auth.js';

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.send('API AppMax online!'));

app.use('/api/webhook/hotmart', hotmart);
app.use('/api/webhook/eduzz', eduzz);
app.use('/api/webhook/kiwify', kiwify);
app.use('/api/webhook/perfectpay', perfectpay);
app.use('/api/webhook/cartpanda', cartpanda);
app.use('/api/webhook/cakto', cakto);
app.use('/api/webhook/kirvano', kirvano);
app.use('/api/webhook/lastlink', lastlink);
app.use('/api/auth', authRouter);

// Exemplo de rota protegida
app.get('/api/protegido', authMiddleware, (req, res) => {
  res.json({ msg: 'Você está autenticado!', user: req.user });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API AppMax rodando na porta ${PORT}`));