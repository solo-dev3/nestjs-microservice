import { Config, loadConfig } from './config';
import { NestjsMicroservice } from './services/main';
import { Logger } from './utils/logger';

const logger = new Logger('nestjs-microservice');

async function main(): Promise<void> {
  const config = loadConfig();
  logger.info('Starting nestjs-microservice...');

  const app = new NestjsMicroservice(config);
  await app.initialize();
  await app.run();

  logger.info('nestjs-microservice completed successfully');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});