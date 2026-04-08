import { app } from './app';
import { env } from './config/env';
import { AppDataSource } from './database/data-source';

AppDataSource.initialize()
  .then(() => {
    app.listen(env.port, () => {
      // eslint-disable-next-line no-console
      console.log(`Backend running on http://localhost:${env.port}`);
    });
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error('Database initialization failed', error);
    process.exit(1);
  });
