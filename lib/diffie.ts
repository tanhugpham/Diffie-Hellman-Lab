export function modPow(
  base: number,
  exponent: number,
  modulus: number
): number {
  let result = 1;

  base = base % modulus;

  while (exponent > 0) {
    if (exponent % 2 === 1) {
      result = (result * base) % modulus;
    }

    exponent = Math.floor(exponent / 2);
    base = (base * base) % modulus;
  }

  return result;
}

export function generatePublicKey(
  g: number,
  privateKey: number,
  p: number
) {
  return modPow(g, privateKey, p);
}

export function generateSharedKey(
  publicKey: number,
  privateKey: number,
  p: number
) {
  return modPow(publicKey, privateKey, p);
}