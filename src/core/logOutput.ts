export function formatMessage(message: string): string {
  return `[SessionKit] [${new Date().toISOString()}] ${message}`;
}

export function logWarning(debug: boolean, message: string, ...args: unknown[]): void {
  if (debug || process.env.NODE_ENV !== 'production') {
    console.warn(formatMessage(message), ...args);
  }
}
