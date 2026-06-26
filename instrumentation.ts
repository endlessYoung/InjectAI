export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { logger } = await import('./src/lib/logger');

    process.on('uncaughtException', (error) => {
      logger.exception(error, 'uncaught-exception');
    });

    process.on('unhandledRejection', (reason) => {
      const error = reason instanceof Error ? reason : new Error(String(reason));
      logger.exception(error, 'unhandled-rejection');
    });

    logger.info('Server instrumentation registered');
  }
}
