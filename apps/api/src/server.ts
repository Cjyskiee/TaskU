import { app } from './app.js'; // yes, .js, even though the file is .ts
import 'dotenv/config';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`API running on port ${PORT}`));