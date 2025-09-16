export const flag = (name: string) =>
  (process.env[`FLAG_${name.toUpperCase()}`] ?? '') === '1';
