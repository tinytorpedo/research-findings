# What a Finite Sieve Can Certify About Twin Primes

**Justin Ayars · November 29, 2026**

## Result

In the open band between 5003² and 5009², **770** candidate pairs pass a small-prime screen. Counting composite endpoints separately gives **319 left hits** and **314 right hits**, enough to certify **at least 137 twin-prime pairs** without knowing which hits landed together. Exactly **123** candidates are struck at both endpoints. Restoring that overlap gives **260 twin-prime pairs**.

## What each count tells us

Let **R** be the number of candidate centers remaining after the small-prime screen. Let **L** and **U** be the sets of those centers with a composite left or right endpoint, respectively. Count each endpoint at most once, using its smallest prime factor as a witness. Let **H** be the sum of the two hit totals, **J** the number of centers hit on both sides, and **T** the number of twin-prime pairs. Inclusion–exclusion gives:

**T = R − H + J.**

Without the overlap count, **T ≥ max(0, R − H)**. In the 5003²–5009² band, 137 is the best lower bound from the two endpoint totals alone: as abstract sets with those sizes, L and U could be disjoint. That is a statement about the information in the totals, not a claim that the actual sieve permits disjointness. The verified overlap adds 123 to that lower bound.

| Open square band | Candidate centers | After small-prime screen | Left hits | Right hits | Both | Twin pairs |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 37²–41² | 51 | 15 | 5 | 4 | 1 | 7 |
| 5003²–5009² | 10,011 | 770 | 319 | 314 | 123 | 260 |

For each band, both endpoints n − 1 and n + 1 must lie strictly between p² and q², and n ranges over multiples of six. The first screen excludes centers with an endpoint divisible by a prime at most the integer part of the cube root of q² − 1. This cutoff is 11 in the first example and 292 in the second. Trial division then identifies the least factor of every composite endpoint. A separate Eratosthenes sieve cross-checks the primality of every candidate endpoint.

## Reproduce and interpret

Run `node verify-finite-band-counts.js` in this directory. The [dependency-free check](verify-finite-band-counts.js) verifies the band endpoints, cross-checks every candidate endpoint, and asserts all counts in the table.

The counting formula is classical inclusion–exclusion. The [original finite-covering packet](README.md) uses additional arithmetic constraints and reports four exact covering maxima of 15, 15, 9, and 8 on the smaller band. This note checks the simpler endpoint-count certificate and exact overlap arithmetic on a band outside the 644-band archive; **it does not claim to extend those four restricted-information optimizations to the larger band**. No asymptotic or infinitude claim is made.

**Provenance:** This note follows the finite-covering work recorded in September 2026 and released in the original packet in November. AI assistance was used for computation and editorial preparation. The separate sieve is an algorithmic cross-check, not external peer review.
