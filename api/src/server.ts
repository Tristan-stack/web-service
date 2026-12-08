import 'dotenv/config';
import { app } from './app';

const port = Number(process.env.PORT ?? 4000);

app.listen(port, (error) => {
  if (error) throw error;
  console.log(`API prête sur http://localhost:${port}`);
});
