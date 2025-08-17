import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import loginRoutes from './routes/login.js';
import mediaRoutes from './routes/media.js';

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.use(loginRoutes);
app.use(mediaRoutes);

app.get('/', (req, res) => {
  res.send('Smart Parking Digital Signage Backend API');
});

export default app; 