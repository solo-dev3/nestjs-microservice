export class Logger {
  private context: string;

  constructor(context: string) {
    this.context = context;
  }

  info(message: string): void {
    console.log('[' + new Date().toISOString() + '] [INFO] [' + this.context + '] ' + message);
  }

  warn(message: string): void {
    console.warn('[' + new Date().toISOString() + '] [WARN] [' + this.context + '] ' + message);
  }

  error(message: string, error?: Error): void {
    console.error('[' + new Date().toISOString() + '] [ERROR] [' + this.context + '] ' + message, error?.stack || '');
  }

  debug(message: string): void {
    console.debug('[' + new Date().toISOString() + '] [DEBUG] [' + this.context + '] ' + message);
  }
}