import express from 'express';

export const app = express();
app.use(express.json()); // lets the server read JSON sent to it

app.get('/health', (req, res) => {
  res.json({"status": "oK"});
});