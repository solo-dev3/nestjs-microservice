import { Config } from '../config';
import { Entity, Result, Status } from '../types';
import { Logger } from '../utils/logger';
import { generateId } from '../utils/helpers';

export class NestjsMicroservice {
  private config: Config;
  private logger: Logger;
  private entities: Map<string, Entity>;

  constructor(config: Config) {
    this.config = config;
    this.logger = new Logger('NestjsMicroservice');
    this.entities = new Map();
  }

  async initialize(): Promise<void> {
    this.logger.info('Initializing...');
  }

  async run(): Promise<void> {
    this.logger.info('Running in ' + this.config.env + ' mode');
  }

  create(name: string): Result<Entity> {
    const entity: Entity = {
      id: generateId(),
      name,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.entities.set(entity.id, entity);
    return { success: true, data: entity };
  }

  getById(id: string): Result<Entity> {
    const entity = this.entities.get(id);
    if (!entity) return { success: false, error: 'Not found' };
    return { success: true, data: entity };
  }

  updateStatus(id: string, status: Status): Result<Entity> {
    const entity = this.entities.get(id);
    if (!entity) return { success: false, error: 'Not found' };
    entity.status = status;
    entity.updatedAt = new Date();
    return { success: true, data: entity };
  }

  getAll(): Entity[] {
    return Array.from(this.entities.values());
  }
}