//Nagy Imre, 2025-10-21, II/E

import express from 'express';
import router from './routes/api.js';

const app = express()

app.use('/api', router)
const PORT = 8000;
app.listen(PORT, () => {
    console.log(`Running on: ${PORT}`);
});