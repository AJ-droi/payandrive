const requiredEnvironmentVariables = [
  'POSTGRES_HOST',
  'POSTGRES_PORT',
  'POSTGRES_USER',
  'POSTGRES_PASSWORD',
  'POSTGRES_DB',
] as const;

export function validateEnvironment(config: Record<string, unknown>) {
  for (const key of requiredEnvironmentVariables) {
    const value = config[key];

    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }

  const postgresPort = Number(config.POSTGRES_PORT);

  if (!Number.isInteger(postgresPort) || postgresPort <= 0) {
    throw new Error('POSTGRES_PORT must be a positive integer');
  }

  return config;
}
