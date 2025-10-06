export const proteinTarget = (weightKg: number, gPerKg = 1.8) => Math.round(weightKg * gPerKg);
export const pretty = (x: unknown) => JSON.stringify(x, null, 2);
