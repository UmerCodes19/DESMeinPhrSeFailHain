# CEN-451 Numerical and Mathematical Verification Report

**Verification Tool:** Independent Python 3.10 verification scripts (`verify_all_math.py` and `verify_practice_problems.py`)  
**Scope:** Every worked numerical example, cryptographic table, matrix calculation, bit trace, brute-force timing row, and practice problem across all 12 lecture files plus all 15 exam-style practice problems authored for the website.

---

## 1. Lecture Worked Examples Verification Summary

| # | Lecture & Slide | Algorithm / Calculation | Slide Output | Python Verified Output | Status |
|---|---|---|---|---|---|
| 1 | Lec 2, S19 | Brute-force search times (`32, 56, 128, 168, 26!` at `1/us` & `10^6/us`) | `35.8m / 2.15ms`, `1142y / 10.01h`, `5.4e24y / 5.4e18y`, `5.9e36y / 5.9e30y`, `6.4e12y / 6.4e6y` | Matches 50%-keyspace averages (`2^(k-1)` or `26!/2`) | Verified (note: "Average" omitted in headers; "proportional to key size" imprecise) |
| 2 | Lec 3, S4-S5 | Caesar Cipher (`k=3`): `hello`, `meet me after the toga party` | `KHOOR`, `PHHW PH DIWHU WKH WRJD SDUWB` | `KHOOR`, `PHHW PH DIWHU WKH WRJD SDUWB` | Verified Exact |
| 3 | Lec 3, S8-S9 | Additive Cipher (`k=15`): `hello` enc & `WTAAD` dec | `WTAAD`, `hello` | `WTAAD`, `hello` | Verified Exact |
| 4 | Lec 3, S10 | Additive brute force (`PHHW PH DIWHU WKH WRJD SDUWB`, 25 keys) | Key 3 = `meet me after the toga party` | All 25 rows exact | Verified Exact |
| 5 | Lec 3, S12 | Additive statistical attack (92-letter ciphertext, ignoring 2 line-break hyphens) | `I=14, V=13, S=12`, `k=4`, `the house is now for sale...` | `I=14, V=13, S=12`, `k=4`, exact plaintext | Verified Exact (2 stray hyphens flagged) |
| 6 | Lec 3, S14 | Multiplicative Cipher (`k=7`): `hello` enc & dec | `XCZZU` (occluded by image); dec omitted | `XCZZU`; `7^-1 mod 26 = 15`, dec = `hello` | Verified (decryption completed on website) |
| 7 | Lec 3, S15-S21 | General Monoalphabetic attack (120 chars) | Frequencies (`P=13.33%..`), `it was disclosed yesterday...` | All 26 relative frequencies & bijection exact | Verified (S20 figure omits 2 letters) |
| 8 | Lec 3, S30-S31 | Hill Cipher 3x3 (`paymoremoney`, `K=[[17,17,5],[21,18,21],[2,2,19]]`) | `RRLMWBKASPDH`, `K^-1=[[4,9,15],[15,17,6],[24,0,17]]` | `RRLMWBKASPDH`, `K*K^-1 ≡ I_3 mod 26` | Verified Exact |
| 9 | Lec 3, S32 | Hill Cipher 4x4 (`codeisreadyz`) | Printed matrix spells `OHKNIHGLLISS`; text says `OHKNIHGKLISS` | True `C = [[14,7,10,13],[8,7,6,7],[5,8,18,18]]` = **`OHKNIHGHFISS`** | **SLIDE ERROR FLAGGED** (`C[2,4]=07`, `C[3,1]=05`; `K^-1` exact) |
| 10 | Lec 3, S35-S36 | Hill Cryptanalysis 2x2 (`hillcipher -> HCRZSSXNSP`) | `X^-1=[[25,22],[1,23]]`, `K=[[3,2],[8,5]]` | `X*X^-1 ≡ I_2`, `K=[[3,2],[8,5]]` (verified on all 5 digrams) | Verified Exact |
| 11 | Lec 3, S37-S38 | Hill Cryptanalysis 3x3 (`P`, `C`, `K = P^-1 C`) | `P^-1`, `K=[[2,3,7],[5,7,9],[1,2,11]]` | `P*P^-1 ≡ I_3`, `P*K ≡ C mod 26` | Verified Exact |
| 12 | Lec 4, S4-S5 | Keyless 4-col Transposition (`meet me at the park`) | `MMTAEEHREAEKTTP`; pattern `(02,06,10,13)` & `(08,12)` | `MMTAEEHREAEKTTP`; true pattern `(02,06,10,14)` & `(04,08,12)` | Ciphertext Exact; **S5 Pattern Typo Flagged** |
| 13 | Lec 4, S6-S7 | Keyed Block-5 Transposition (`enemyattackstonightz`, key `3,1,4,5,2`) | `EEMYN TAACT TKONS HITZG` | `EEMYNTAACTTKONSHITZG` | Verified Exact |
| 14 | Lec 4, S9-S11 | Columnar Transposition & DecKey derivation | `ETTHEAKIMAOTYCNZNTSG`, `DecKey=(2,5,1,3,4)`; `(2,6,3,1,4,7,5)->(4,1,3,5,7,2,6)` | Exact match on enc, dec, and both DecKey derivations | Verified Exact |
| 15 | Lec 4, S12 | Double Transposition (`enemyattackstonightz`, key `3,1,4,5,2`) | `TIYTEAOZHMCSEANGYKTN` | **`TIYTEAOZHMCSEANGTKTN`** | **SLIDE ERROR FLAGGED** (17th char `Y` instead of `T`) |
| 16 | Lec 5, S6-S8 | Division relation `255/11` and `-255/11` | `23*11+2`, `(-24)*11+9` | `255`, `-255` | Verified Exact |
| 17 | Lec 5, S10-S19 | Euclidean & EEA: `(36,10)`, `(2740,1760)`, `(25,60)`, `(161,28)`, `(17,0)`, `(0,45)` | `2`, `20`, `5`, `(7, s=-1, t=6)`, `(17, 1, 0)`, `(45, 0, 1)` | Every table cell & Bezout identity exact | Verified Exact |
| 18 | Lec 5, S23-S27 | Mod operations & Home Work (`17+27 mod 14`, `12-43 mod 13`, `123*(-10) mod 19`) | S23: `2,0,10,3`; S26: `6,9,17`; S27: Homework | S23 & S26 exact; S27 answers: `2`, `8`, `5` | Verified Exact |
| 19 | Lec 5, S31 | Large integer mod properties (a, b, c) | (a) `mod 11 = 6`, (b) `mod 16 = 10`, (c) `mod 16 = 6` | All 3 are `mod 11`: `6, 10, 6` (under `mod 16`: `0` and `1`) | **SLIDE ERROR FLAGGED** (`mod 16` typo for `mod 11`) |
| 20 | Lec 5, S38-S46 | Multiplicative inverses (`Z_10`, `Z_11`, EEA `11` in `Z_26`, `23` in `Z_100`, `12` in `Z_26`) | `19`, `87` (Row 2 `t=19`), none | `19`, `87` (Row 2 true `t=9`), none | Final answers exact; **S45 Row 2 `t=19` Typo Flagged** |
| 21 | Lec 5, S50-S57 | Matrix ops, 2x2 det, 3x3 det, 4x4 residue inverse in `Z_26` | S50 `d_23=10`; S54 `14`; S55 `-25` (minor `24`); S57 `A, A^-1, det 21 & 5` | S50 **`d_23=-10`**; S54 `14`; S55 **`-29`** (minor **`26`**); S57 exact | **S50 & S55 ERRORS FLAGGED**; S51-S54, S57 exact |
| 22 | Lec 6, S10-S22 | S-DES complete keygen & encryption (`PT=01110010`, `K=1010000010`) | `K1=10100100, K2=01000011, IP=10101001, R1=11011001, SW=10011101, R2=11101101, CT=01110111` | Every intermediate bit string, S-box lookup, and decryption back to `01110010` exact | Verified Exact |
| 23 | Lec 6, S31-S34 | DES hex example & Avalanche Effect traces (plaintext & key bit-4 flips) | `da02ce3a89ecac3b`; S34 R13 `6d208dbb9bdeeaa` (15 chars) | Exact; S34 R13 true value `6d208dbbb9bdeeaa` | **S34 R13 Missing Hex Digit Flagged** |
| 24 | Lec 6, S36 | DES Strength Brute-Force table (`56, 128, 168, 192, 256, 26!`) | Row 6: `2! = 4x10^26`, `6.3x10^6 years` at `10^13/s` | True: **`26! ≈ 4.03x10^26`**, **`6.3x10^5 years`** at `10^13/s` | **S36 TWO ERRORS FLAGGED** |
| 25 | Lec 7, S20-S38 | AES S-box, Inv S-box, SubBytes, ShiftRows, MixColumns (all 4 cols), AddRoundKey | All matrices on S23, S27, S30, S35-S38 | 100% FIPS 197 match (note S30 key cell `(3,3)=6A` vs S48 `6E`) | Verified (S30 vs S48 erratum noted) |
| 26 | Lec 7, S44-S48 | AES-128 Key Expansion Round 8 to Round 9 (`w36..w39`) | `AC 77 66 F3 19 FA DC 21 28 D1 29 41 57 5C 00 6E` | Exact byte-for-byte match | Verified Exact (S47 notation slip noted) |
| 27 | Lec 7, S51-S52 | Full AES-128 `"Two One Nine Two"` + `"Thats my Kung Fu"` | S51 prints `N=43, e=25`; S52 hides R0 State; Final CT `29 C3 50 5F 57 14 20 F6 40 22 99 B3 1A 02 D7 3A` | True ASCII `N=4E, e=65`; Hidden R0 State `[[00,3C,6E,47],[1F,4E,22,74],[0E,08,1B,31],[54,59,0B,1A]]`; All 11 round keys, R1 matrices, and Final CT 100% exact | **S51 ASCII Typos Flagged**; S52 Trace Verified Exact |
| 28 | Lec 8, S27-S31 | RSA (`p=17,q=11,e=7,M=88`) & Practice (`p=3,q=11,e=17,M=32`) | `n=187, phi=160, d=23, C=11, M=88`; Practice unworked | `n=187, phi=160, d=23, C=11, M=88`; Practice: `n=33, phi=20, d=13, C=32, M=32` | Verified Exact (S24/25/27 blank `φ` glyph flagged) |
| 29 | Lec 9, S9-S12 | Diffie-Hellman (`q=353, alpha=3, X_A=97, X_B=233`) | `Y_A=40, Y_B=248, K=160` (with dropped superscripts `397, 3233, 24897, 40233`) | `3` confirmed primitive root of `353`; `Y_A=40, Y_B=248, K=160` exact | Math Exact; **4 Dropped-Superscript Typos Flagged** |
| 30 | Lec 12, P3 (S31) | Simple Hash Function: XOR (`n=8`, 6 blocks) | `01010011` | **`01000011`** (Bit 4: `1^0^0^0^1^0 = 0`, not `1`) | **SLIDE ERROR FLAGGED** |
| 31 | Lec 12, P6-P8 (S34-S36) | Simple Hash Function: RXOR (`n=8`, Left-Shift, 6 blocks) | `00101010` | `00101010` (all 6 intermediate hashes exact) | Verified Exact |

---

## 2. Website Practice Problems Verification Summary

All 15 independently solvable exam-style practice problems authored for Tab 3 (`content/numericals.js`) were computed and verified via `verify_practice_problems.py`:

| Problem ID | Topic | Problem Parameters | Python Verified Solution |
|---|---|---|---|
| P1 | CryptoMaths (EEA & Mod) | Find `17^-1 mod 43` via EEA and compute `-37 mod 12` | `gcd(43,17)=1`, `t=-5 => 38` (`17*38=646≡1 mod 43`); `-37 mod 12 = 11` |
| P2 | Additive Cipher | Encrypt `"security"` (`k=9`); Decrypt `"JHLZHY"` (`k=7`) | `"BNLDARCH"`; `"caesar"` |
| P3 | Multiplicative Cipher | Encrypt `"exam"` (`k=11`), find `11^-1 mod 26`, decrypt back | `11^-1 = 19`; CT = `"STAC"`; PT = `"exam"` |
| P4 | Hill Cipher (2x2) | Encrypt `"help"` with `K=[[3,3],[2,5]]`, find `K^-1 mod 26`, decrypt | `det=9, det^-1=3, K^-1=[[15,17],[20,9]]`; CT = `"DPLE"`; PT = `"help"` |
| P5 | Vernam Cipher | Encrypt `P = 10110101` with `K = 01101110`, verify decryption | `C = 11011011`, `C XOR K = 10110101` |
| P6 | Columnar Transposition | Encrypt `"cryptography"` with `EncKey=(2,4,1,3)`, derive `DecKey`, decrypt | `DecKey=(3,1,4,2)`; CT = `"ROPPRYCTAYGH"`; PT = `"cryptography"` |
| P7 | Double Transposition | Apply 2nd columnar pass to `"roppryctaygh"` with `EncKey=(2,4,1,3)` | CT2 = `"OYYPTHRRAPCG"`; double dec recovers `"cryptography"` |
| P8 | Simplified DES (S-DES) | Encrypt `PT = 10100101` with `K = 0010010111` (all stages) | `K1=00101111, K2=11101010, IP=01110100, R1=10010100, SW=01001001, R2=01101001, CT=00110110` |
| P9 | DES Brute-Force Timing | Average search time for 40-bit key at `10^9` decryptions/sec | `2^39 / 10^9 = 549.76 s = 9.16 minutes` |
| P10 | Multiple DES & MiTM | Naive vs Meet-in-the-Middle complexity for double 40-bit cipher | Naive `2^80` vs MiTM worst-case `2 * 2^40 = 2^41` (cf. `2^57` for 2-DES) |
| P11 | AES MixColumns GF(2^8) | Verify Column 2 of Slide 35 (`[F2, 4C, E7, 8C]^T`) | `[40, D4, E4, A5]^T` (all 16 GF(2^8) intermediate byte products verified) |
| P12 | AES Key Expansion | Compute Round 1 Key (`w4..w7`) from `"Thats my Kung Fu"` (`Rcon[1]=01000000`) | `g(w3) = B6 5A 9D 85`; `w4..w7 = E2 32 FC F1 91 12 91 88 B1 59 E4 E6 D6 79 A2 93` |
| P13 | RSA Cryptosystem | (a) Slide 31 `p=3, q=11, e=17, M=32`; (b) Exam problem `p=5, q=11, e=3, M=9` | (a) `d=13, C=32, M=32` (degenerate); (b) `n=55, phi=40, d=27, C=14, M=9` |
| P14 | Diffie-Hellman & MiTM | `q=23, alpha=5, X_A=6, X_B=15`; MiTM Darth `X_D1=4, X_D2=9` | Legitimate `Y_A=8, Y_B=19, K=2`; MiTM `Y_D1=4, Y_D2=11, K2(A-D)=9, K1(B-D)=3` |
| P15 | Simple Hash XOR & RXOR | 4 blocks `10110010, 01101101, 11001010, 00110111` (XOR & Left-Shift RXOR) | XOR = `00100010`; RXOR = `10000010` (all 4 rotated steps verified) |
