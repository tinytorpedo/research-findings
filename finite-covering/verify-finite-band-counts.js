#!/usr/bin/env node
'use strict';

// Reproduce the two finite-band counts with no external dependencies.
// Run: node verify-finite-band-counts.js
function smallestFactor(n) {
  if (n % 2 === 0) return 2;
  for (let d = 3; d * d <= n; d += 2) {
    if (n % d === 0) return d;
  }
  return 0; // n is prime (all inputs are > 2).
}

function checkBand(p, q) {
  const x = q * q - 1;
  let y = 1;
  while ((y + 1) ** 3 <= x) y++;
  if (smallestFactor(p) || smallestFactor(q)) throw Error('Nonprime band boundary');
  for (let v = p + 1; v < q; v++) {
    if (!smallestFactor(v)) throw Error('Band boundaries are not consecutive primes');
  }

  // Separate primality check: mark composites with an Eratosthenes sieve.
  const composite = new Uint8Array(x + 1);
  for (let d = 2; d * d <= x; d++) {
    if (!composite[d]) {
      for (let k = d * d; k <= x; k += d) composite[k] = 1;
    }
  }

  let candidates = 0, rough = 0, left = 0, right = 0, both = 0, sieveTwins = 0;
  for (let n = Math.ceil((p * p + 2) / 6) * 6; n + 1 < q * q; n += 6) {
    candidates++;
    const l = smallestFactor(n - 1);
    const r = smallestFactor(n + 1);
    if (Boolean(l) !== Boolean(composite[n - 1]) ||
        Boolean(r) !== Boolean(composite[n + 1])) throw Error('Endpoint mismatch at ' + n);
    if (!composite[n - 1] && !composite[n + 1]) sieveTwins++;
    if ((l && l <= y) || (r && r <= y)) continue;
    rough++;
    if (l) left++;
    if (r) right++;
    if (l && r) both++;
  }
  const twins = rough - left - right + both;
  if (twins !== sieveTwins) throw Error('Twin count mismatch');
  return {p, q, y, candidates, rough, left, right, both, twins};
}

const examples = [
  {p:37, q:41, y:11, candidates:51, rough:15, left:5, right:4, both:1, twins:7},
  {p:5003, q:5009, y:292, candidates:10011, rough:770, left:319, right:314, both:123, twins:260},
];
for (const expected of examples) {
  const actual = checkBand(expected.p, expected.q);
  for (const key of Object.keys(expected)) {
    if (actual[key] !== expected[key]) throw Error('Unexpected ' + key + ': ' + JSON.stringify(actual));
  }
  console.log(JSON.stringify(actual));
}
