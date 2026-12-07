export function jumpHash(keyBigInt, numBuckets) {
  let k = BigInt.asUintN(64, BigInt(keyBigInt)), b = -1n, j = 0n;
  while (j < BigInt(numBuckets)) {
    b = j; k = BigInt.asUintN(64, k * 2862933555777941757n + 1n);
    j = BigInt(Math.floor(Number(b + 1n) * (2147483648 / Number((k >> 33n) + 1n))));
  }
  return Number(b);
}
