// Tab 3 Part 1 (LaTeX Typeset): Master Formula Cheat Sheet + Numerical Modules N1 to N7
const NUMERICALS_CHEATSHEET = [
  {
    category: "Cryptographic Mathematics (Lecture 5)",
    formulas: [
      {
        formula: "\\(a = q \\times n + r \\quad (n > 0,\\; 0 \\le r < n)\\)",
        purpose: "Cryptographic integer division relation",
        condition: "For negative dividend \\(a\\) with \\(r < 0\\): set \\(q \\leftarrow q - 1\\) and \\(r \\leftarrow r + n\\)."
      },
      {
        formula: "\\(\\gcd(a, 0) = a, \\quad \\gcd(a, b) = \\gcd(b,\\; a \\bmod b)\\)",
        purpose: "Euclidean Algorithm for GCD",
        condition: "\\(a, b \\ge 0\\); integers are relatively prime iff \\(\\gcd(a, b) = 1\\)."
      },
      {
        formula: "\\(s \\cdot a + t \\cdot b = \\gcd(a, b)\\)",
        purpose: "Extended Euclidean Algorithm (Bezout identity)",
        condition: "Init \\(r_1=a,\\, r_2=b,\\, s_1=1,\\, s_2=0,\\, t_1=0,\\, t_2=1\\); update \\(x = x_1 - q x_2\\)."
      },
      {
        formula: "\\((a \\circ b) \\bmod n = \\bigl[(a \\bmod n) \\circ (b \\bmod n)\\bigr] \\bmod n\\)",
        purpose: "Modular addition, subtraction, and multiplication properties",
        condition: "\\(\\circ \\in \\{+, -, \\times\\}\\); always apply the outer \\(\\bmod\\, n\\)."
      },
      {
        formula: "\\(a \\times b \\equiv 1 \\pmod{n} \\iff b = a^{-1} \\bmod n\\)",
        purpose: "Modular multiplicative inverse in \\(\\mathbb{Z}_n\\)",
        condition: "Exists iff \\(\\gcd(n, a) = 1\\); computed via EEA (\\(r_1 = n,\\, r_2 = a\\)) as \\(t_1 \\bmod n\\)."
      },
      {
        formula: "\\(\\det\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = (ad - bc) \\bmod n\\)",
        purpose: "\\(2 \\times 2\\) residue matrix determinant and inverse check",
        condition: "Matrix \\(\\mathbf{A}\\) is invertible in \\(\\mathbb{Z}_n\\) iff \\(\\gcd(\\det(\\mathbf{A}), n) = 1\\)."
      }
    ]
  },
  {
    category: "Classical Substitution Ciphers (Lecture 3)",
    formulas: [
      {
        formula: "\\(C = (P + k) \\bmod 26, \\quad P = (C - k) \\bmod 26\\)",
        purpose: "Additive Cipher (Caesar fixes \\(k = 3\\))",
        condition: "0-indexed \\(\\mathbb{Z}_{26}\\) (\\(a=00 \\dots z=25\\)); 25 useful keys (\\(k \\in \\{1 \\dots 25\\}\\))."
      },
      {
        formula: "\\(C = (P \\times k) \\bmod 26, \\quad P = (C \\times k^{-1}) \\bmod 26\\)",
        purpose: "Multiplicative Cipher",
        condition: "\\(k \\in \\mathbb{Z}_{26}^*\\) (\\(\\gcd(k, 26)=1\\)): 12 keys \\(\\{1,3,5,7,9,11,15,17,19,21,23,25\\}\\)."
      },
      {
        formula: "\\(\\mathbf{C} = \\mathbf{P}\\mathbf{K} \\bmod 26, \\quad \\mathbf{P} = \\mathbf{C}\\mathbf{K}^{-1} \\bmod 26\\)",
        purpose: "Hill Cipher (CEN-451 Row-Vector Convention)",
        condition: "\\(\\mathbf{K}\\) is \\(m \\times m\\) with \\(\\gcd(\\det(\\mathbf{K}), 26)=1\\); pad final block with \\(\\text{z}\\)."
      },
      {
        formula: "\\(\\mathbf{Y} = \\mathbf{X}\\mathbf{K} \\bmod 26 \\implies \\mathbf{K} = \\mathbf{X}^{-1}\\mathbf{Y} \\bmod 26\\)",
        purpose: "Hill Cipher Known-Plaintext Cryptanalysis",
        condition: "Requires \\(m\\) linearly independent \\((\\mathbf{P}, \\mathbf{C})\\) pairs so \\(\\mathbf{X}\\) is invertible in \\(\\mathbb{Z}_{26}\\)."
      },
      {
        formula: "\\(c_i = p_i \\oplus k_i, \\quad p_i = c_i \\oplus k_i\\)",
        purpose: "Vernam Cipher and One-Time Pad (OTP)",
        condition: "OTP requires a truly random, message-length, single-use discarded key."
      }
    ]
  },
  {
    category: "Transposition Ciphers (Lecture 4)",
    formulas: [
      {
        formula: "\\(\\text{DecKey}[\\text{EncKey}[i]] \\leftarrow i \\quad (1 \\le i \\le \\text{Column})\\)",
        purpose: "Derive Columnar Decryption Key from Encryption Key",
        condition: "Manual 3-step method: Add index \\(1\\dots n\\), Swap rows, Sort ascending by bottom row."
      },
      {
        formula: "\\(C = \\text{Columnar}\\bigl(\\text{Columnar}(P, K),\\, K\\bigr)\\)",
        purpose: "Double Transposition Cipher",
        condition: "First pass yields Middle-text; second pass writes Middle-text row-by-row."
      }
    ]
  },
  {
    category: "Simplified DES / S-DES (Lecture 6)",
    formulas: [
      {
        formula: "\\(K_1 = P_8(\\text{LS-}1(P_{10}(K))), \\quad K_2 = P_8(\\text{LS-}2(\\text{LS-}1(P_{10}(K))))\\)",
        purpose: "S-DES 8-bit subkey generation from 10-bit key \\(K\\)",
        condition: "\\(\\text{LS-}1\\) and \\(\\text{LS-}2\\) rotate each 5-bit half independently; \\(\\text{LS-}2\\) acts on \\(\\text{LS-}1\\) output."
      },
      {
        formula: "\\(\\text{CT} = \\text{IP}^{-1}\\bigl(f_{K_2}(\\text{SW}(f_{K_1}(\\text{IP}(\\text{PT}))))\\bigr)\\)",
        purpose: "S-DES 8-bit Encryption",
        condition: "Decryption keeps \\(\\text{IP}\\) first and \\(\\text{IP}^{-1}\\) last, applying \\(K_2\\) then \\(K_1\\)."
      },
      {
        formula: "\\(f_K(L, R) = \\bigl(L \\oplus F(R, \\text{SK}),\\; R\\bigr)\\)",
        purpose: "S-DES Feistel round function",
        condition: "\\(F = P_4(S_0(x_{0..3}) \\parallel S_1(x_{4..7}))\\) on \\(E/P(R) \\oplus \\text{SK}\\); Row \\(=(b_1 b_4)_2\\), Col \\(=(b_2 b_3)_2\\)."
      }
    ]
  },
  {
    category: "DES & Multiple DES (Lecture 2 & Lecture 6)",
    formulas: [
      {
        formula: "\\(T_{\\text{avg}} = \\dfrac{N / 2}{\\text{Rate}} = \\dfrac{2^{k-1}}{\\text{Rate}}\\)",
        purpose: "Average exhaustive brute-force key search time",
        condition: "\\(N = 2^k\\) (or \\(26!\\) for monoalphabetic); 50% of keyspace searched on average."
      },
      {
        formula: "\\(c = E_{K_2}(E_{K_1}(m)), \\quad m = D_{K_1}(D_{K_2}(c))\\)",
        purpose: "Double-DES (2DES)",
        condition: "Broken by Meet-in-the-Middle on \\(M = E_{K_1}(m) = D_{K_2}(c)\\) in \\(O(2^{57})\\)."
      },
      {
        formula: "\\(c = E_{K_1}(D_{K_2}(E_{K_1}(m))), \\quad m = D_{K_1}(E_{K_2}(D_{K_1}(c)))\\)",
        purpose: "Two-Key Triple-DES (EDE mode)",
        condition: "112-bit key; backward compatible with single DES when \\(K_1 = K_2\\)."
      },
      {
        formula: "\\(c = E_{K_3}(E_{K_2}(E_{K_1}(m))) \\;\\; [\\text{NIST/PGP: } E_{K_3}(D_{K_2}(E_{K_1}(m)))]\\)",
        purpose: "Three-Key Triple-DES (168-bit key)",
        condition: "Slide 41 shows EEE; standard NIST/PGP uses EDE. Effective security \\(2^{112}\\)."
      }
    ]
  },
  {
    category: "Advanced Encryption Standard / AES (Lecture 7)",
    formulas: [
      {
        formula: "\\(\\{02\\} \\cdot A = \\begin{cases} (a_6\\dots a_0 0)_2 & \\text{if } a_7 = 0 \\\\ (a_6\\dots a_0 0)_2 \\oplus (00011011)_2 & \\text{if } a_7 = 1 \\end{cases}\\)",
        purpose: "\\(\\text{GF}(2^8)\\) multiplication by \\(\\{02\\}\\) in MixColumns",
        condition: "Inspect original MSB \\(a_7\\) BEFORE left shifting; \\((00011011)_2 = \\text{0x1B}\\)."
      },
      {
        formula: "\\(\\{03\\} \\cdot A = A \\oplus (\\{02\\} \\cdot A)\\)",
        purpose: "\\(\\text{GF}(2^8)\\) multiplication by \\(\\{03\\}\\) in MixColumns",
        condition: "Addition in \\(\\text{GF}(2^8)\\) is bitwise XOR (no carries)."
      },
      {
        formula: "\\(w[i] = w[i-4] \\oplus g(w[i-1]) \\quad (i \\equiv 0 \\pmod 4)\\)",
        purpose: "AES-128 Key Expansion (start of each round key)",
        condition: "\\(g(w) = \\text{SubWord}(\\text{RotWord}(w)) \\oplus [\\text{RC}[i/4],\\, 00,\\, 00,\\, 00]\\); else \\(w[i]=w[i-4]\\oplus w[i-1]\\)."
      }
    ]
  },
  {
    category: "Public-Key Cryptography & RSA (Lecture 8)",
    formulas: [
      {
        formula: "\\(Y = E(PU_b, X), \\quad Y = E(PR_a, X), \\quad Z = E\\bigl(PU_b, E(PR_a, X)\\bigr)\\)",
        purpose: "Public-key Confidentiality, Authentication, and Combined modes",
        condition: "Combined decryption peels outer layer first: \\(X = D(PU_a, D(PR_b, Z))\\)."
      },
      {
        formula: "\\(n = p \\times q, \\quad \\phi(n) = (p - 1)(q - 1), \\quad e \\cdot d \\equiv 1 \\pmod{\\phi(n)}\\)",
        purpose: "RSA key generation",
        condition: "\\(p \\ne q\\) prime; \\(1 < e < \\phi(n)\\); \\(\\gcd(\\phi(n), e) = 1\\); compute \\(d\\) modulo \\(\\phi(n)\\)."
      },
      {
        formula: "\\(C = M^e \\bmod n, \\quad M = C^d \\bmod n\\)",
        purpose: "RSA encryption and decryption",
        condition: "\\(0 \\le M < n\\); Public key \\(PU = \\{e, n\\}\\), Private key \\(PR = \\{d, n\\}\\)."
      }
    ]
  },
  {
    category: "Diffie-Hellman Key Exchange (Lecture 9)",
    formulas: [
      {
        formula: "\\(Y_A = \\alpha^{X_A} \\bmod q, \\quad Y_B = \\alpha^{X_B} \\bmod q\\)",
        purpose: "Diffie-Hellman public value generation",
        condition: "\\(q\\) prime, \\(\\alpha < q\\) primitive root of \\(q\\); private \\(X_A, X_B < q\\)."
      },
      {
        formula: "\\(K = (Y_B)^{X_A} \\bmod q = (Y_A)^{X_B} \\bmod q = \\alpha^{X_A X_B} \\bmod q\\)",
        purpose: "Diffie-Hellman shared secret key",
        condition: "Vulnerable to MiTM unless authenticated via digital signatures and certificates."
      }
    ]
  },
  {
    category: "Hashing & Message Authentication (Lectures 10-12)",
    formulas: [
      {
        formula: "\\(\\text{I: } E(K,[M\\parallel H(M)]) \\;|\\; \\text{II: } M\\parallel E(K,H(M)) \\;|\\; \\text{III: } M\\parallel H(M\\parallel S) \\;|\\; \\text{IV: } E(K,[M\\parallel H(M\\parallel S)])\\)",
        purpose: "Hash Message Authentication Usages I to IV",
        condition: "Usages I & IV provide confidentiality; Usage III uses zero encryption."
      },
      {
        formula: "\\(\\text{stored} = \\text{salt} \\parallel H(\\text{salt} \\parallel \\text{password})\\)",
        purpose: "Salted one-way OS password storage",
        condition: "Salt is random, unique per user, and stored non-secret alongside the hash."
      },
      {
        formula: "\\(C_i = b_{i1} \\oplus b_{i2} \\oplus \\dots \\oplus b_{im} \\quad (1 \\le i \\le n)\\)",
        purpose: "Simple Bit-by-Bit XOR Hash (LRC)",
        condition: "Unchanged-hash error probability \\(= 2^{-n}\\); RXOR adds 1-bit circular shift before each block."
      }
    ]
  }
];

const NUMERICALS_PART_1 = [
  {
    id: "N1",
    lectureId: "lec-05",
    lectureRef: "Lecture 5 (99-CryptoMaths), Slides 6-57",
    title: "Modular Arithmetic, Euclidean / Extended Euclidean Algorithm & Matrices",
    formulaLatex: "\\begin{aligned}\n\\text{Division:} &\\quad a = q \\times n + r \\qquad (n > 0,\\; 0 \\le r < n) \\\\\n\\text{Euclidean:} &\\quad \\gcd(a, 0) = a, \\qquad \\gcd(a, b) = \\gcd(b,\\; a \\bmod b) \\\\\n\\text{EEA Inverse } (b^{-1} \\bmod n): &\\quad r_1 = n,\\; r_2 = b,\\; t_1 = 0,\\; t_2 = 1 \\\\\n&\\quad q = \\lfloor r_1 / r_2 \\rfloor, \\quad r = r_1 - q r_2, \\quad t = t_1 - q t_2 \\\\\n&\\quad \\text{Stop at } r_2 = 0: \\text{ if } r_1 = 1 \\text{ then } b^{-1} = t_1 \\bmod n \\\\\n2 \\times 2 \\text{ Determinant:} &\\quad \\det\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = ad - bc\n\\end{aligned}",
    variables: [
      "\\(a, b, n\\): Integers with positive modulus \\(n > 0\\).",
      "\\(q, r\\): Integer quotient and non-negative remainder (\\(0 \\le r < n\\)).",
      "\\(t_1, t_2, t\\): Bezout coefficients tracking the modular inverse of \\(b\\) modulo \\(n\\)."
    ],
    given: "Lecture Example A (Slide 44): Find the multiplicative inverse of \\(b = 11\\) in \\(\\mathbb{Z}_{26}\\).\nLecture Example B (Slide 45): Find the multiplicative inverse of \\(b = 23\\) in \\(\\mathbb{Z}_{100}\\).\nLecture Example C (Slide 55): Compute \\(\\det\\begin{bmatrix} 5 & 2 & 1 \\\\ 3 & 0 & -4 \\\\ 2 & 1 & 6 \\end{bmatrix}\\).",
    required: "Full step-by-step EEA tables, positive least residues in \\(\\mathbb{Z}_n\\), and verified \\(3 \\times 3\\) cofactor expansion.",
    steps: [
      "For EEA inverse of \\(b \\bmod n\\), initialize Row 1 with \\(r_1 = n\\), \\(r_2 = b\\), \\(t_1 = 0\\), \\(t_2 = 1\\).",
      "In each row, compute \\(q = \\lfloor r_1 / r_2 \\rfloor\\), \\(r = r_1 - q r_2\\), and \\(t = t_1 - q t_2\\).",
      "Shift columns left for the next row: \\((r_1, r_2) \\leftarrow (r_2, r)\\) and \\((t_1, t_2) \\leftarrow (t_2, t)\\). Repeat until \\(r_2 = 0\\).",
      "Check final \\(r_1 = \\gcd(n, b)\\). If \\(r_1 = 1\\), return \\(b^{-1} = t_1 \\bmod n\\) (add \\(n\\) if \\(t_1 < 0\\)). Verify \\((b \\times b^{-1}) \\bmod n = 1\\).",
      "For \\(3 \\times 3\\) determinant along Row 1, expand \\(+a_{11} M_{11} - a_{12} M_{12} + a_{13} M_{13}\\) carefully tracking double negatives."
    ],
    workedExample: {
      summary: "Worked Example A (Inverse of 11 in Z_26), Example B (Inverse of 23 in Z_100), and Example C (3x3 Determinant)",
      tables: [
        {
          caption: "EEA Table: Multiplicative Inverse of 11 in Z_26 (Slide 44, Verified Exact)",
          headers: ["\\(q\\)", "\\(r_1\\)", "\\(r_2\\)", "\\(r = r_1 - qr_2\\)", "\\(t_1\\)", "\\(t_2\\)", "\\(t = t_1 - qt_2\\)"],
          rows: [
            ["\\(2\\)", "\\(26\\)", "\\(11\\)", "\\(4\\)", "\\(0\\)", "\\(1\\)", "\\(-2\\)"],
            ["\\(2\\)", "\\(11\\)", "\\(4\\)", "\\(3\\)", "\\(1\\)", "\\(-2\\)", "\\(5\\)"],
            ["\\(1\\)", "\\(4\\)", "\\(3\\)", "\\(1\\)", "\\(-2\\)", "\\(5\\)", "\\(-7\\)"],
            ["\\(3\\)", "\\(3\\)", "\\(1\\)", "\\(0\\)", "\\(5\\)", "\\(-7\\)", "\\(26\\)"],
            ["\\(-\\)", "\\(\\mathbf{1}\\) (gcd)", "\\(0\\)", "\\(-\\)", "\\(\\mathbf{-7}\\) (\\(t_1\\))", "\\(26\\)", "\\(-\\)"]
          ]
        },
        {
          caption: "EEA Table: Multiplicative Inverse of 23 in Z_100 (Slide 45, Row 2 Typo Corrected)",
          headers: ["\\(q\\)", "\\(r_1\\)", "\\(r_2\\)", "\\(r\\)", "\\(t_1\\)", "\\(t_2\\)", "\\(t\\) (Verified)"],
          rows: [
            ["\\(4\\)", "\\(100\\)", "\\(23\\)", "\\(8\\)", "\\(0\\)", "\\(1\\)", "\\(-4\\)"],
            ["\\(2\\)", "\\(23\\)", "\\(8\\)", "\\(7\\)", "\\(1\\)", "\\(-4\\)", "\\(\\mathbf{9}\\) [Slide 45 printed 19]"],
            ["\\(1\\)", "\\(8\\)", "\\(7\\)", "\\(1\\)", "\\(-4\\)", "\\(9\\)", "\\(-13\\)"],
            ["\\(7\\)", "\\(7\\)", "\\(1\\)", "\\(0\\)", "\\(9\\)", "\\(-13\\)", "\\(100\\)"],
            ["\\(-\\)", "\\(\\mathbf{1}\\) (gcd)", "\\(0\\)", "\\(-\\)", "\\(\\mathbf{-13}\\) (\\(t_1\\))", "\\(100\\)", "\\(-\\)"]
          ]
        }
      ],
      notes: [
        "Example A Result: \\(\\gcd(26, 11) = 1\\). \\(t_1 = -7 \\equiv -7 + 26 = 19 \\pmod{26}\\). Verification: \\(11 \\times 19 = 209 = 8(26) + 1 \\equiv 1 \\pmod{26}\\).",
        "Example B Result: \\(\\gcd(100, 23) = 1\\). \\(t_1 = -13 \\equiv -13 + 100 = 87 \\pmod{100}\\). Verification: \\(23 \\times 87 = 2001 \\equiv 1 \\pmod{100}\\).",
        "Example C (Slide 55 Determinant, Source Error Flagged): \\(\\det = 5(0 \\cdot 6 - (-4)(1)) - 2(3 \\cdot 6 - (-4)(2)) + 1(3 \\cdot 1 - 0 \\cdot 2) = 5(4) - 2(18 + 8) + 3 = 20 - 52 + 3 = -29\\). (Slide 55 miscomputed \\(18 + 8\\) as \\(24\\), giving \\(-25\\).)",
        "Slide 27 Homework Solutions: \\((17 + 27) \\bmod 14 = 2\\); \\((12 - 43) \\bmod 13 = -31 \\bmod 13 = 8\\); \\((123 \\times (-10)) \\bmod 19 = -1230 \\bmod 19 = 5\\)."
      ]
    },
    romanUrdu: "Extended Euclidean table mein sab se aam ghalti yeh hoti hai ke student \\(t = t_1 - q \\cdot t_2\\) mein double-negative bhool jata hai (jaise \\(1 - 2(-4) = 1 + 8 = 9\\)). Aur jab final \\(t_1\\) negative aaye (maslan \\(-7 \\bmod 26\\)), toh us mein modulus \\(n\\) add kar ke positive \\(\\mathbb{Z}_n\\) value (\\(19\\)) banana kabhi na bhoolein. Aakhir mein hamesha \\((b \\times b^{-1}) \\bmod n = 1\\) verify karein!",
    practiceProblem: "Use the Extended Euclidean Algorithm to find \\(17^{-1} \\bmod 43\\). Also compute \\((-37) \\bmod 12\\) using cryptographic non-negative remainder rules.",
    practiceSolutionSteps: [
      "Part 1: Run EEA with \\(r_1 = 43,\\; r_2 = 17,\\; t_1 = 0,\\; t_2 = 1\\):",
      "$$\\begin{array}{r|rrrrrr} q & r_1 & r_2 & r & t_1 & t_2 & t \\\\ \\hline 2 & 43 & 17 & 9 & 0 & 1 & -2 \\\\ 1 & 17 & 9 & 8 & 1 & -2 & 3 \\\\ 1 & 9 & 8 & 1 & -2 & 3 & -5 \\\\ 8 & 8 & 1 & 0 & 3 & -5 & 43 \\\\ \\hline - & \\mathbf{1} & 0 & - & \\mathbf{-5} & 43 & - \\end{array}$$",
      "Since \\(r_1 = \\gcd(43, 17) = 1\\), the inverse exists and \\(t_1 = -5\\). Map to \\(\\mathbb{Z}_{43}\\): $$17^{-1} \\bmod 43 = (-5 + 43) \\bmod 43 = 38$$ Verification: \\(17 \\times 38 = 646 = 15(43) + 1 \\equiv 1 \\pmod{43}\\).",
      "Part 2: Compute \\((-37) \\bmod 12\\): Standard division gives \\(-37 = (-3)(12) + (-1)\\). Since \\(r = -1 < 0\\), decrement \\(q\\) to \\(-4\\) and add \\(12\\) to \\(r\\): $$-37 = (-4)(12) + 11 \\implies (-37) \\bmod 12 = 11$$"
    ]
  },
  {
    id: "N2",
    lectureId: "lec-03",
    lectureRef: "Lecture 3 (3-Substitution), Slides 5-12",
    title: "Caesar / Additive Cipher (Encryption, Decryption, Brute-Force & Frequency Analysis)",
    formulaLatex: "\\begin{aligned}\n\\text{Encryption:} &\\quad C = E(k, P) = (P + k) \\bmod 26 \\\\\n\\text{Decryption:} &\\quad P = D(k, C) = (C - k) \\bmod 26 \\\\\n\\text{Statistical Key Recovery:} &\\quad k = \\bigl(\\text{index}(C_{\\max}) - 4\\bigr) \\bmod 26 \\qquad (\\text{since } \\text{e} = 04)\n\\end{aligned}",
    variables: [
      "\\(P \\in \\mathbb{Z}_{26}\\): Plaintext letter index (\\(a=00 \\dots z=25\\)).",
      "\\(C \\in \\mathbb{Z}_{26}\\): Ciphertext letter index (\\(A=00 \\dots Z=25\\)).",
      "\\(k \\in \\{1, 2, \\dots, 25\\}\\): Additive shift key (Caesar cipher fixes \\(k = 3\\))."
    ],
    given: "Example 1 (Slides 8-9): Plaintext \\(P = \\text{\"hello\"}\\), key \\(k = 15\\). Encrypt, then decrypt \\(\\text{\"WTAAD\"}\\).\nExample 2 (Slide 12): 92-letter intercepted ciphertext where \\(\\text{I}\\) appears 14 times (highest frequency).",
    required: "Step-by-step encryption/decryption in \\(\\mathbb{Z}_{26}\\) and statistical key recovery.",
    steps: [
      "Map every plaintext letter to its 0-indexed value in \\(\\mathbb{Z}_{26}\\) (\\(a = 00 \\dots z = 25\\)).",
      "For encryption, compute \\(C = (P + k) \\bmod 26\\) and map to UPPERCASE letters.",
      "For decryption, compute \\(P = (C - k) \\bmod 26\\); if \\(C - k < 0\\), add \\(26\\) before mapping to lowercase letters.",
      "For frequency analysis, match the most frequent ciphertext letter \\(C_{\\max}\\) to English \\(\\text{e} = 04\\) and solve \\(k = (C_{\\max} - 4) \\bmod 26\\)."
    ],
    workedExample: {
      summary: "Encrypting 'hello' (k = 15), Decrypting 'WTAAD' (k = 15), and Slide 12 Statistical Attack",
      tables: [
        {
          caption: "Additive Encryption & Decryption (k = 15, Slides 8-9)",
          headers: ["PT", "\\(P\\)", "Enc: \\((P + 15) \\bmod 26\\)", "CT", "Dec: \\((C - 15) \\bmod 26\\)", "Recovered PT"],
          rows: [
            ["h", "\\(07\\)", "\\((07 + 15) \\bmod 26 = 22\\)", "W", "\\((22 - 15) \\bmod 26 = 07\\)", "h"],
            ["e", "\\(04\\)", "\\((04 + 15) \\bmod 26 = 19\\)", "T", "\\((19 - 15) \\bmod 26 = 04\\)", "e"],
            ["l", "\\(11\\)", "\\((11 + 15) \\bmod 26 = 00\\)", "A", "\\((00 - 15) \\bmod 26 = -15 + 26 = 11\\)", "l"],
            ["l", "\\(11\\)", "\\((11 + 15) \\bmod 26 = 00\\)", "A", "\\((00 - 15) \\bmod 26 = 11\\)", "l"],
            ["o", "\\(14\\)", "\\((14 + 15) \\bmod 26 = 03\\)", "D", "\\((03 - 15) \\bmod 26 = -12 + 26 = 14\\)", "o"]
          ]
        }
      ],
      notes: [
        "Ciphertext \\(= \\text{WTAAD}\\); Decrypted Plaintext \\(= \\text{hello}\\).",
        "Slide 10 Brute-Force on \\(\\text{PHHW PH DIWHU WKH WRJD SDUWB}\\): testing \\(k=1, 2, 3\\) reveals \\(k = 3\\) (\\(\\text{\"meet me after the toga party\"}\\)).",
        "Slide 12 Statistical Attack (92 letters): \\(\\text{I} = 14, \\text{V} = 13, \\text{S} = 12\\). Map \\(\\text{I}(08) \\to \\text{e}(04) \\implies k = (8 - 4) \\bmod 26 = 4\\), recovering \\(\\text{\"the house is now for sale for four million dollars...\"}\\)."
      ]
    },
    romanUrdu: "Decryption mein jab \\(C - k\\) negative ho jaye (jaise \\(0 - 15 = -15\\)), toh bas us mein \\(26\\) add kar dein: \\(-15 + 26 = 11\\) ('l'). Statistical attack mein sab se zyada aane wale ciphertext letter ke index mein se \\(4\\) ('e' ka index) minus kar ke \\(\\bmod\\, 26\\) le lein, seedha key \\(k\\) nikal aayegi!",
    practiceProblem: "(a) Encrypt \\(\\text{\"security\"}\\) using the Additive Cipher with \\(k = 9\\).\n(b) Decrypt \\(\\text{\"JHLZHY\"}\\) using the Additive Cipher with \\(k = 7\\).",
    practiceSolutionSteps: [
      "(a) Encryption \\(C = (P + 9) \\bmod 26\\) for \\(\\text{\"security\"}\\):",
      "$$\\begin{aligned} \\text{s}(18) &: (18+9)\\bmod 26 = 01 \\to \\text{B}, & \\text{e}(04) &: (04+9)\\bmod 26 = 13 \\to \\text{N} \\\\ \\text{c}(02) &: (02+9)\\bmod 26 = 11 \\to \\text{L}, & \\text{u}(20) &: (20+9)\\bmod 26 = 03 \\to \\text{D} \\\\ \\text{r}(17) &: (17+9)\\bmod 26 = 00 \\to \\text{A}, & \\text{i}(08) &: (08+9)\\bmod 26 = 17 \\to \\text{R} \\\\ \\text{t}(19) &: (19+9)\\bmod 26 = 02 \\to \\text{C}, & \\text{y}(24) &: (24+9)\\bmod 26 = 07 \\to \\text{H} \\end{aligned}$$",
      "Ciphertext \\(= \\mathbf{\\text{BNLDARCH}}\\).",
      "(b) Decryption \\(P = (C - 7) \\bmod 26\\) for \\(\\text{\"JHLZHY\"}\\):",
      "$$\\begin{aligned} \\text{J}(09) &: (09-7)\\bmod 26 = 02 \\to \\text{c}, & \\text{H}(07) &: (07-7)\\bmod 26 = 00 \\to \\text{a} \\\\ \\text{L}(11) &: (11-7)\\bmod 26 = 04 \\to \\text{e}, & \\text{Z}(25) &: (25-7)\\bmod 26 = 18 \\to \\text{s} \\\\ \\text{H}(07) &: (07-7)\\bmod 26 = 00 \\to \\text{a}, & \\text{Y}(24) &: (24-7)\\bmod 26 = 17 \\to \\text{r} \\end{aligned}$$",
      "Recovered Plaintext \\(= \\mathbf{\\text{caesar}}\\)."
    ]
  },
  {
    id: "N3",
    lectureId: "lec-03",
    lectureRef: "Lecture 3 (3-Substitution), Slides 13-14",
    title: "Multiplicative Cipher (Valid Keys, Encryption & Inverse Decryption)",
    formulaLatex: "\\begin{aligned}\n\\text{Encryption:} &\\quad C = (P \\times k) \\bmod 26 \\\\\n\\text{Decryption:} &\\quad P = (C \\times k^{-1}) \\bmod 26 \\qquad [\\text{corrects Slide 13 diagram typo}] \\\\\n\\text{Valid Keys } (\\mathbb{Z}_{26}^*): &\\quad \\gcd(k, 26) = 1 \\implies k \\in \\{1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25\\}\n\\end{aligned}",
    variables: [
      "\\(P, C \\in \\mathbb{Z}_{26}\\): Plaintext and ciphertext indices (\\(00\\dots 25\\)).",
      "\\(k \\in \\mathbb{Z}_{26}^*\\): Encryption key coprime to \\(26\\) (odd and \\(\\ne 13\\)).",
      "\\(k^{-1}\\): Multiplicative inverse of \\(k\\) satisfying \\(k \\cdot k^{-1} \\equiv 1 \\pmod{26}\\)."
    ],
    given: "Lecture Example (Slide 14): Plaintext \\(\\text{\"hello\"}\\), key \\(k = 7\\).",
    required: "Encrypt \\(\\text{\"hello\"}\\), compute \\(7^{-1} \\bmod 26\\), and decrypt back to \\(\\text{\"hello\"}\\).",
    steps: [
      "Verify \\(\\gcd(k, 26) = 1\\) so decryption is uniquely possible.",
      "Encrypt each letter via \\(C = (P \\times k) \\bmod 26\\).",
      "Compute \\(k^{-1} \\bmod 26\\) using EEA (with \\(r_1 = 26,\\; r_2 = k\\)).",
      "Decrypt each letter via \\(P = (C \\times k^{-1}) \\bmod 26\\)."
    ],
    workedExample: {
      summary: "Encrypting 'hello' (k = 7 -> 'XCZZU') and Decrypting via 7^-1 mod 26 = 15",
      tables: [
        {
          caption: "Multiplicative Encryption (k = 7) and Decryption (k^-1 = 15)",
          headers: ["PT", "\\(P\\)", "Enc: \\((P \\times 7) \\bmod 26\\)", "CT", "Dec: \\((C \\times 15) \\bmod 26\\)", "Recovered PT"],
          rows: [
            ["h", "\\(07\\)", "\\(49 \\bmod 26 = 23\\)", "X", "\\(345 \\bmod 26 = 07\\)", "h"],
            ["e", "\\(04\\)", "\\(28 \\bmod 26 = 02\\)", "C", "\\(30 \\bmod 26 = 04\\)", "e"],
            ["l", "\\(11\\)", "\\(77 \\bmod 26 = 25\\)", "Z", "\\(375 \\bmod 26 = 11\\)", "l"],
            ["l", "\\(11\\)", "\\(77 \\bmod 26 = 25\\)", "Z", "\\(375 \\bmod 26 = 11\\)", "l"],
            ["o", "\\(14\\)", "\\(98 \\bmod 26 = 20\\)", "U", "\\(300 \\bmod 26 = 14\\)", "o"]
          ]
        }
      ],
      notes: [
        "Inverse check: \\(7 \\times 15 = 105 = 4(26) + 1 \\equiv 1 \\pmod{26} \\implies 7^{-1} = 15\\).",
        "Ciphertext \\(= \\text{XCZZU}\\) (occluded behind image on Slide 14); decryption recovers \\(\\text{hello}\\)."
      ]
    },
    romanUrdu: "Multiplicative cipher mein decryption ke liye \\(C\\) ko \\(k\\) se divide NAHI karte, balkay \\(k^{-1} \\bmod 26\\) nikal kar multiply karte hain! Agar \\(k\\) even number ya \\(13\\) ho toh \\(\\gcd(k, 26) \\ne 1\\) hone ki wajah se key invalid hoti hai aur decryption mumkin nahi.",
    practiceProblem: "Encrypt \\(\\text{\"exam\"}\\) using a Multiplicative Cipher with \\(k = 11\\). Find \\(11^{-1} \\bmod 26\\) and decrypt the ciphertext back to \\(\\text{\"exam\"}\\).",
    practiceSolutionSteps: [
      "Step 1 (Key Validity): \\(\\gcd(11, 26) = 1\\), so \\(k = 11\\) is valid.",
      "Step 2 (Encryption \\(C = 11 P \\bmod 26\\)):",
      "$$\\begin{aligned} \\text{e}(04) &: (4 \\times 11) = 44 \\bmod 26 = 18 \\to \\text{S} \\\\ \\text{x}(23) &: (23 \\times 11) = 253 \\bmod 26 = 19 \\to \\text{T} \\quad (253 - 9 \\times 26 = 19) \\\\ \\text{a}(00) &: (0 \\times 11) = 0 \\bmod 26 = 00 \\to \\text{A} \\\\ \\text{m}(12) &: (12 \\times 11) = 132 \\bmod 26 = 02 \\to \\text{C} \\quad (132 - 5 \\times 26 = 2) \\end{aligned}$$",
      "Ciphertext \\(= \\mathbf{\\text{STAC}}\\).",
      "Step 3 (Inverse): From EEA (N1), \\(11 \\times 19 = 209 = 8(26) + 1 \\equiv 1 \\pmod{26} \\implies 11^{-1} = 19\\).",
      "Step 4 (Decryption \\(P = 19 C \\bmod 26\\)):",
      "$$\\begin{aligned} \\text{S}(18) &: (18 \\times 19) = 342 \\bmod 26 = 04 \\to \\text{e}, & \\text{T}(19) &: (19 \\times 19) = 361 \\bmod 26 = 23 \\to \\text{x} \\\\ \\text{A}(00) &: (0 \\times 19) = 0 \\bmod 26 = 00 \\to \\text{a}, & \\text{C}(02) &: (2 \\times 19) = 38 \\bmod 26 = 12 \\to \\text{m} \\end{aligned}$$",
      "Recovered Plaintext \\(= \\mathbf{\\text{exam}}\\)."
    ]
  },
  {
    id: "N4",
    lectureId: "lec-03",
    lectureRef: "Lecture 3 (3-Substitution), Slides 26-38",
    title: "Hill Cipher (Row-Vector Encryption, Decryption & Known-Plaintext Cryptanalysis)",
    formulaLatex: "\\begin{aligned}\n\\text{Encryption (Row-Vector):} &\\quad \\mathbf{C} = \\mathbf{P}\\mathbf{K} \\bmod 26 \\\\\n\\text{Decryption:} &\\quad \\mathbf{P} = \\mathbf{C}\\mathbf{K}^{-1} \\bmod 26 \\\\\n\\text{Known-Plaintext Attack:} &\\quad \\mathbf{Y} = \\mathbf{X}\\mathbf{K} \\bmod 26 \\implies \\mathbf{K} = \\mathbf{X}^{-1}\\mathbf{Y} \\bmod 26 \\\\\n2 \\times 2 \\text{ Inverse in } \\mathbb{Z}_{26}: &\\quad \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = (ad - bc)^{-1} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix} \\bmod 26\n\\end{aligned}",
    variables: [
      "\\(\\mathbf{P}, \\mathbf{C}\\): Row vectors (or matrices whose rows are \\(m\\)-letter blocks) in \\(\\mathbb{Z}_{26}\\).",
      "\\(\\mathbf{K}, \\mathbf{K}^{-1}\\): Invertible \\(m \\times m\\) key matrix and its inverse in \\(\\mathbb{Z}_{26}\\) (\\(\\gcd(\\det(\\mathbf{K}), 26) = 1\\)).",
      "\\(\\mathbf{X}, \\mathbf{Y}\\): \\(m \\times m\\) matrices built by stacking \\(m\\) known plaintext/ciphertext row pairs."
    ],
    given: "Example 1 (Slides 30-31): \\(\\text{\"paymoremoney\"}\\), \\(m = 3\\), \\(\\mathbf{K} = \\begin{bmatrix} 17 & 17 & 5 \\\\ 21 & 18 & 21 \\\\ 2 & 2 & 19 \\end{bmatrix}\\).\nExample 2 (Slides 35-36): Known plaintext \\(\\text{\"hillcipher\"} \\to \\text{\"HCRZSSXNSP\"}\\), \\(m = 2\\).",
    required: "Encrypt all 4 blocks of \\(\\text{\"paymoremoney\"}\\), verify Slide 32's \\(4 \\times 4\\) erratum, and recover \\(\\mathbf{K}\\) via Known-Plaintext Attack.",
    steps: [
      "Convert plaintext to \\(00\\dots 25\\), strip spaces, pad final block with \\(\\text{z} = 25\\) if needed.",
      "Place each \\(m\\)-letter block as a HORIZONTAL ROW vector \\(\\mathbf{P}\\) on the LEFT of \\(\\mathbf{K}\\).",
      "Multiply \\(\\mathbf{P}\\mathbf{K}\\) and reduce every element modulo \\(26\\).",
      "For Known-Plaintext Attack, stack \\(m\\) pairs into \\(\\mathbf{X}\\) and \\(\\mathbf{Y}\\), compute \\(\\mathbf{X}^{-1} \\bmod 26\\), and compute \\(\\mathbf{K} = \\mathbf{X}^{-1}\\mathbf{Y} \\bmod 26\\)."
    ],
    workedExample: {
      summary: "Example 1 (3x3 'paymoremoney'), Example 2 (2x2 Cryptanalysis), and Slide 32 Erratum",
      tables: [
        {
          caption: "Example 1: 3x3 Hill Encryption of 'paymoremoney' (Slides 30-31, Verified Exact)",
          headers: ["Block", "Row Vector \\(\\mathbf{P}\\)", "Raw Product \\(\\mathbf{P}\\mathbf{K}\\)", "\\(\\bmod\\, 26\\)", "CT"],
          rows: [
            ["pay", "\\([15,\\, 00,\\, 24]\\)", "\\([303,\\, 303,\\, 531]\\)", "\\([17,\\, 17,\\, 11]\\)", "RRL"],
            ["mor", "\\([12,\\, 14,\\, 17]\\)", "\\([532,\\, 490,\\, 677]\\)", "\\([12,\\, 22,\\, 01]\\)", "MWB"],
            ["emo", "\\([04,\\, 12,\\, 14]\\)", "\\([348,\\, 312,\\, 538]\\)", "\\([10,\\, 00,\\, 18]\\)", "KAS"],
            ["ney", "\\([13,\\, 04,\\, 24]\\)", "\\([353,\\, 341,\\, 605]\\)", "\\([15,\\, 03,\\, 07]\\)", "PDH"]
          ]
        },
        {
          caption: "Example 2: Known-Plaintext Attack on 'hillcipher' -> 'HCRZSSXNSP' (Slides 35-36)",
          headers: ["Step", "Mathematical Derivation"],
          rows: [
            ["1. Build \\(\\mathbf{X}, \\mathbf{Y}\\)", "\\(\\mathbf{X} = \\begin{bmatrix} 7 & 8 \\\\ 11 & 11 \\end{bmatrix}, \\quad \\mathbf{Y} = \\begin{bmatrix} 7 & 2 \\\\ 17 & 25 \\end{bmatrix}\\)"],
            ["2. Determinant", "\\(\\det(\\mathbf{X}) = 7(11) - 8(11) = -11 \\equiv 15 \\pmod{26}\\); \\(15^{-1} \\bmod 26 = 7\\)"],
            ["3. Inverse \\(\\mathbf{X}^{-1}\\)", "\\(7 \\begin{bmatrix} 11 & -8 \\\\ -11 & 7 \\end{bmatrix} \\bmod 26 = \\begin{bmatrix} 25 & 22 \\\\ 1 & 23 \\end{bmatrix}\\)"],
            ["4. Key \\(\\mathbf{K} = \\mathbf{X}^{-1}\\mathbf{Y}\\)", "\\(\\begin{bmatrix} 25 & 22 \\\\ 1 & 23 \\end{bmatrix} \\begin{bmatrix} 7 & 2 \\\\ 17 & 25 \\end{bmatrix} = \\begin{bmatrix} 549 & 600 \\\\ 398 & 577 \\end{bmatrix} \\bmod 26 = \\begin{bmatrix} 3 & 2 \\\\ 8 & 5 \\end{bmatrix}\\)"],
            ["5. Verify 'ci'", "\\([2,\\, 8] \\begin{bmatrix} 3 & 2 \\\\ 8 & 5 \\end{bmatrix} = [70,\\, 44] \\bmod 26 = [18,\\, 18] = \\text{SS}\\)"]
          ]
        }
      ],
      notes: [
        "Example 1 Ciphertext \\(= \\text{RRLMWBKASPDH}\\), with Slide 31 inverse \\(\\mathbf{K}^{-1} = \\begin{bmatrix} 4 & 9 & 15 \\\\ 15 & 17 & 6 \\\\ 24 & 0 & 17 \\end{bmatrix}\\).",
        "Slide 32 \\(4 \\times 4\\) Erratum ('codeisreadyz'): \\(C_{2,4} = 397 \\bmod 26 = 07\\) (H, not 11) and \\(C_{3,1} = 135 \\bmod 26 = 05\\) (F, not 11). True verified ciphertext is \\(\\text{OHKNIHGHFISS}\\) (not \\(\\text{OHKNIHGKLISS}\\))."
      ]
    },
    romanUrdu: "CEN-451 mein hamesha ROW-VECTOR convention hai: \\(\\mathbf{P}\\) hamesha LEFT side par rakhein (\\(\\mathbf{C} = \\mathbf{P}\\mathbf{K} \\bmod 26\\), aur Known-Plaintext mein \\(\\mathbf{K} = \\mathbf{X}^{-1}\\mathbf{Y} \\bmod 26\\)). Matrix inverse mein pehle \\(\\det \\bmod 26\\) aur uska inverse \\(d^{-1} \\bmod 26\\) nikal kar adjugate se multiply karein.",
    practiceProblem: "Using the CEN-451 row-vector Hill Cipher with \\(\\mathbf{K} = \\begin{bmatrix} 3 & 3 \\\\ 2 & 5 \\end{bmatrix}\\): (a) Encrypt \\(\\text{\"help\"}\\); (b) Find \\(\\mathbf{K}^{-1} \\bmod 26\\) and verify decryption back to \\(\\text{\"help\"}\\).",
    practiceSolutionSteps: [
      "(a) Encryption (\\(\\mathbf{C} = \\mathbf{P}\\mathbf{K} \\bmod 26\\)): Split \\(\\text{\"help\"}\\) into \\(\\text{he} = [7,\\, 4]\\) and \\(\\text{lp} = [11,\\, 15]\\).",
      "$$\\begin{bmatrix} 7 & 4 \\\\ 11 & 15 \\end{bmatrix} \\begin{bmatrix} 3 & 3 \\\\ 2 & 5 \\end{bmatrix} = \\begin{bmatrix} 29 & 41 \\\\ 63 & 108 \\end{bmatrix} \\bmod 26 = \\begin{bmatrix} 3 & 15 \\\\ 11 & 4 \\end{bmatrix} \\implies \\mathbf{\\text{DPLE}}$$",
      "(b) Compute \\(\\mathbf{K}^{-1} \\bmod 26\\): \\(\\det(\\mathbf{K}) = (3)(5) - (3)(2) = 9\\). Since \\(\\gcd(9, 26) = 1\\) and \\(9 \\times 3 = 27 \\equiv 1 \\pmod{26}\\), we have \\(9^{-1} = 3\\).",
      "$$\\mathbf{K}^{-1} = 3 \\begin{bmatrix} 5 & -3 \\\\ -2 & 3 \\end{bmatrix} \\bmod 26 = \\begin{bmatrix} 15 & -9 \\\\ -6 & 9 \\end{bmatrix} \\bmod 26 = \\begin{bmatrix} 15 & 17 \\\\ 20 & 9 \\end{bmatrix}$$",
      "Verify decryption \\(\\mathbf{P} = \\mathbf{C}\\mathbf{K}^{-1} \\bmod 26\\):",
      "$$\\begin{bmatrix} 3 & 15 \\\\ 11 & 4 \\end{bmatrix} \\begin{bmatrix} 15 & 17 \\\\ 20 & 9 \\end{bmatrix} = \\begin{bmatrix} 345 & 186 \\\\ 245 & 223 \\end{bmatrix} \\bmod 26 = \\begin{bmatrix} 7 & 4 \\\\ 11 & 15 \\end{bmatrix} \\implies \\mathbf{\\text{help}}$$"
    ]
  },
  {
    id: "N5",
    lectureId: "lec-03",
    lectureRef: "Lecture 3 (3-Substitution), Slides 39-42",
    title: "Vernam Cipher and Bitwise XOR Operations",
    formulaLatex: "\\begin{aligned}\n\\text{Encryption:} &\\quad c_i = p_i \\oplus k_i \\\\\n\\text{Decryption:} &\\quad p_i = c_i \\oplus k_i = (p_i \\oplus k_i) \\oplus k_i = p_i \\oplus 0 = p_i \\\\\n\\text{XOR Identities:} &\\quad A \\oplus 0 = A, \\quad A \\oplus A = 0, \\quad A \\oplus B = B \\oplus A\n\\end{aligned}",
    variables: [
      "\\(p_i, k_i, c_i \\in \\{0, 1\\}\\): The \\(i\\)-th binary bit of plaintext, keystream, and ciphertext."
    ],
    given: "8-bit Plaintext \\(P = (01001011)_2\\) (ASCII 'K') and 8-bit Key \\(K = (10110110)_2\\).",
    required: "Compute ciphertext \\(C = P \\oplus K\\) and verify self-inverse decryption \\(P = C \\oplus K\\).",
    steps: [
      "Align plaintext bits and key bits vertically from MSB to LSB.",
      "Apply XOR column-by-column: output \\(1\\) if bits differ, \\(0\\) if bits match.",
      "Apply the identical XOR operation between \\(C\\) and \\(K\\) to restore \\(P\\)."
    ],
    workedExample: {
      summary: "Bit-by-Bit Vernam XOR Encryption and Self-Inverse Decryption",
      tables: [
        {
          caption: "Vernam XOR Bit Trace",
          headers: ["Bit Position", "1", "2", "3", "4", "5", "6", "7", "8"],
          rows: [
            ["Plaintext \\(p_i\\)", "0", "1", "0", "0", "1", "0", "1", "1"],
            ["Key \\(k_i\\)", "1", "0", "1", "1", "0", "1", "1", "0"],
            ["Ciphertext \\(c_i = p_i \\oplus k_i\\)", "1", "1", "1", "1", "1", "1", "0", "1"],
            ["Decrypt \\(c_i \\oplus k_i\\)", "0", "1", "0", "0", "1", "0", "1", "1"]
          ]
        }
      ],
      notes: [
        "Ciphertext \\(C = (11111101)_2\\); Decryption \\(C \\oplus K = (01001011)_2 = P\\)."
      ]
    },
    romanUrdu: "XOR ka aasan rule hai: Different = 1, Same = 0. XOR khud apna inverse hai kyunke ek hi key \\(k_i\\) do baar XOR hone par \\(k_i \\oplus k_i = 0\\) ban kar cancel ho jati hai aur original \\(p_i\\) wapas mil jata hai!",
    practiceProblem: "Encrypt \\(P = (10110101)_2\\) using the Vernam Cipher with keystream \\(K = (01101110)_2\\) and verify decryption.",
    practiceSolutionSteps: [
      "Encryption (\\(C = P \\oplus K\\)):",
      "$$\\begin{aligned} P &= 1011\\,0101_2 \\\\ \\oplus\\; K &= 0110\\,1110_2 \\\\ \\hline C &= \\mathbf{1101\\,1011_2} \\end{aligned}$$",
      "Decryption Verification (\\(P = C \\oplus K\\)):",
      "$$\\begin{aligned} C &= 1101\\,1011_2 \\\\ \\oplus\\; K &= 0110\\,1110_2 \\\\ \\hline P &= \\mathbf{1011\\,0101_2} \\quad (\\text{Verified}) \\end{aligned}$$"
    ]
  },
  {
    id: "N6",
    lectureId: "lec-04",
    lectureRef: "Lecture 4 (4-Transposition), Slides 4-11",
    title: "Keyless, Keyed, and Columnar Transposition (with DecKey Derivation)",
    formulaLatex: "\\begin{aligned}\n\\text{Columnar Enc:} &\\quad \\text{Write Row-by-Row} \\longrightarrow \\text{Permute Cols (EncKey)} \\longrightarrow \\text{Read Col-by-Col} \\\\\n\\text{Columnar Dec:} &\\quad \\text{Write Col-by-Col} \\longrightarrow \\text{Permute Cols (DecKey)} \\longrightarrow \\text{Read Row-by-Row} \\\\\n\\text{Key Inversion:} &\\quad \\text{DecKey}[\\text{EncKey}[i]] \\leftarrow i \\quad \\forall\\, i \\in \\{1, 2, \\dots, \\text{Column}\\}\n\\end{aligned}",
    variables: [
      "\\(\\text{EncKey}[j]\\): Source column moved to destination column \\(j\\) during encryption.",
      "\\(\\text{DecKey}[j]\\): Source column moved to destination column \\(j\\) during decryption."
    ],
    given: "Example A (Slides 9-10): \\(\\text{\"enemyattackstonightz\"}\\), \\(\\text{EncKey} = (3, 1, 4, 5, 2)\\).\nExample B (Slide 11): \\(\\text{EncKey} = (2, 6, 3, 1, 4, 7, 5)\\).",
    required: "Encrypt and decrypt Example A, and apply the 3-step manual method to derive \\(\\text{DecKey}\\) for Example B.",
    steps: [
      "Pad plaintext with \\(\\text{z}\\) so total length is a multiple of the column count.",
      "Write plaintext row-by-row, reorder columns via \\(\\text{EncKey}\\), and read column-by-column.",
      "Manual 3-step \\(\\text{DecKey}\\): (1) Add index \\(1\\dots n\\) below \\(\\text{EncKey}\\), (2) Swap rows, (3) Sort vertical pairs by bottom row ascending \\(1\\dots n\\)."
    ],
    workedExample: {
      summary: "Columnar Encryption/Decryption ('enemyattackstonightz') and 3-Step DecKey Derivation",
      tables: [
        {
          caption: "Original 4x5 Grid -> Permuted Grid by EncKey (3, 1, 4, 5, 2)",
          headers: ["Row", "Orig Col 1-5", "Dest 1 (Src 3)", "Dest 2 (Src 1)", "Dest 3 (Src 4)", "Dest 4 (Src 5)", "Dest 5 (Src 2)"],
          rows: [
            ["Row 1", "e n e m y", "E", "E", "M", "Y", "N"],
            ["Row 2", "a t t a c", "T", "A", "A", "C", "T"],
            ["Row 3", "k s t o n", "T", "K", "O", "N", "S"],
            ["Row 4", "i g h t z", "H", "I", "T", "Z", "G"]
          ]
        },
        {
          caption: "Manual 3-Step DecKey Derivation for EncKey = (2, 6, 3, 1, 4, 7, 5) (Slide 11)",
          headers: ["Stage", "1", "2", "3", "4", "5", "6", "7"],
          rows: [
            ["1. Add Index (EncKey / Idx)", "2 / 1", "6 / 2", "3 / 3", "1 / 4", "4 / 5", "7 / 6", "5 / 7"],
            ["2. Swap Rows (Idx / EncKey)", "1 / 2", "2 / 6", "3 / 3", "4 / 1", "5 / 4", "6 / 7", "7 / 5"],
            ["3. Sort Bottom 1..7 (DecKey)", "4 / 1", "1 / 2", "3 / 3", "5 / 4", "7 / 5", "2 / 6", "6 / 7"]
          ]
        }
      ],
      notes: [
        "Ciphertext \\(= \\text{ETTHEAKIMAOTYCNZNTSG}\\); \\(\\text{DecKey}(3,1,4,5,2) = (2,5,1,3,4)\\); \\(\\text{DecKey}(2,6,3,1,4,7,5) = (4,1,3,5,7,2,6)\\).",
        "Keyless Example (Slide 4): \\(\\text{\"meet me at the park\"}\\) in 4 columns yields \\(\\text{MMTAEEHREAEKTTP}\\) (Slide 5 pattern text typo noted: true columns are \\((01,05,09,13),\\, (02,06,10,14),\\, (03,07,11,15),\\, (04,08,12)\\))."
      ]
    },
    romanUrdu: "\\(\\text{EncKey} = (3, 1, 4, 5, 2)\\) ka matlab hai source Column 3 destination ke Column 1 mein jayega. \\(\\text{DecKey}\\) nikalne ke liye 'Add index, Swap, Sort' lagayein aur check kar lein ke \\(\\text{DecKey}[\\text{EncKey}[i]] = i\\) har position ke liye true ho!",
    practiceProblem: "Given plaintext \\(\\text{\"cryptography\"}\\) (12 letters) and \\(\\text{EncKey} = (2, 4, 1, 3)\\): (a) Encrypt using Columnar Transposition; (b) Derive \\(\\text{DecKey}\\); (c) Verify decryption.",
    practiceSolutionSteps: [
      "(a) Write \\(\\text{\"cryptography\"}\\) row-by-row into a \\(3 \\times 4\\) grid and permute columns by \\(\\text{EncKey} = (2, 4, 1, 3)\\):",
      "$$\\begin{bmatrix} c & r & y & p \\\\ t & o & g & r \\\\ a & p & h & y \\end{bmatrix} \\xrightarrow{\\text{EncKey }(2,4,1,3)} \\begin{bmatrix} R & P & C & Y \\\\ O & R & T & G \\\\ P & Y & A & H \\end{bmatrix}$$",
      "Read column-by-column: \\(\\text{Col 1} = \\text{ROP},\\; \\text{Col 2} = \\text{PRY},\\; \\text{Col 3} = \\text{CTA},\\; \\text{Col 4} = \\text{YGH} \\implies \\text{CT} = \\mathbf{\\text{ROPPRYCTAYGH}}\\).",
      "(b) Manual 3-step \\(\\text{DecKey}\\) derivation:",
      "$$\\text{Add index: } \\begin{pmatrix} 2 & 4 & 1 & 3 \\\\ 1 & 2 & 3 & 4 \\end{pmatrix} \\xrightarrow{\\text{Swap}} \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 4 & 1 & 3 \\end{pmatrix} \\xrightarrow{\\text{Sort}} \\begin{pmatrix} 3 & 1 & 4 & 2 \\\\ 1 & 2 & 3 & 4 \\end{pmatrix} \\implies \\text{DecKey} = (3, 1, 4, 2)$$",
      "(c) Decryption: Writing \\(\\text{ROPPRYCTAYGH}\\) column-by-column, permuting columns with \\((3, 1, 4, 2)\\), and reading row-by-row restores \\(\\mathbf{\\text{cryptography}}\\)."
    ]
  },
  {
    id: "N7",
    lectureId: "lec-04",
    lectureRef: "Lecture 4 (4-Transposition), Slide 12",
    title: "Double Transposition Cipher (Two-Pass Encryption & Decryption)",
    formulaLatex: "\\begin{aligned}\n\\text{Pass 1:} &\\quad M = \\text{Columnar}_{\\text{Enc}}(P,\\; \\text{EncKey}) \\qquad (\\text{Middle-text}) \\\\\n\\text{Pass 2:} &\\quad C = \\text{Columnar}_{\\text{Enc}}(M,\\; \\text{EncKey}) \\\\\n\\text{Decryption:} &\\quad M = \\text{Columnar}_{\\text{Dec}}(C,\\; \\text{DecKey}), \\quad P = \\text{Columnar}_{\\text{Dec}}(M,\\; \\text{DecKey})\n\\end{aligned}",
    variables: [
      "\\(M\\): Intermediate Middle-text emitted by Pass 1 and written row-by-row into Pass 2.",
      "\\(\\text{EncKey},\\; \\text{DecKey}\\): Forward and inverse column permutation keys."
    ],
    given: "Lecture Example (Slide 12): \\(P = \\text{\"enemyattackstonightz\"}\\), \\(\\text{EncKey} = (3, 1, 4, 5, 2)\\), \\(\\text{DecKey} = (2, 5, 1, 3, 4)\\).",
    required: "Execute both encryption passes and document Slide 12's single-letter typo.",
    steps: [
      "Pass 1: Compute Middle-text \\(M\\) via Columnar Transposition.",
      "Pass 2: Write \\(M\\) ROW-BY-ROW into a fresh grid of the same column width.",
      "Permute columns via \\(\\text{EncKey}\\) and read COLUMN-BY-COLUMN to obtain final Ciphertext \\(C\\)."
    ],
    workedExample: {
      summary: "Two-Pass Double Transposition on 'enemyattackstonightz' (Slide 12)",
      tables: [
        {
          caption: "Pass 2 Grid on Middle-Text 'ettheakimaotycnzntsg' with EncKey = (3, 1, 4, 5, 2)",
          headers: ["Row", "Middle-Text Row", "Dest 1 (Src 3)", "Dest 2 (Src 1)", "Dest 3 (Src 4)", "Dest 4 (Src 5)", "Dest 5 (Src 2)"],
          rows: [
            ["Row 1", "e t t h e", "T", "E", "H", "E", "T"],
            ["Row 2", "a k i m a", "I", "A", "M", "A", "K"],
            ["Row 3", "o t y c n", "Y", "O", "C", "N", "T"],
            ["Row 4", "z n t s g", "T", "Z", "S", "G", "N"]
          ]
        }
      ],
      notes: [
        "Verified Exact Final Ciphertext \\(= \\text{TIYTEAOZHMCSEANGTKTN}\\).",
        "Source Discrepancy Note (Slide 12): Slide 12 misprints character 17 as \\(\\text{Y}\\) (\\(\\text{TIYTEAOZHMCSEANGYKTN}\\)) instead of \\(\\text{T}\\) (creating a duplicate Y and dropping a T)."
      ]
    },
    romanUrdu: "Pass 1 ka output Middle-text milne ke baad usay dobara ROW-BY-ROW naye grid mein likhein, aur aakhir mein letters count zaroor check kar lein (jaise Slide 12 mein extra 'Y' typo pakra gaya!).",
    practiceProblem: "Continuing from Practice Problem N6 (Middle-text \\(M = \\text{\"roppryctaygh\"}\\)), perform Pass 2 with \\(\\text{EncKey} = (2, 4, 1, 3)\\) to find the Double Transposition ciphertext.",
    practiceSolutionSteps: [
      "Write Middle-text \\(M = \\text{\"roppryctaygh\"}\\) row-by-row into a \\(3 \\times 4\\) grid and permute with \\(\\text{EncKey} = (2, 4, 1, 3)\\):",
      "$$\\begin{bmatrix} r & o & p & p \\\\ r & y & c & t \\\\ a & y & g & h \\end{bmatrix} \\xrightarrow{\\text{EncKey }(2,4,1,3)} \\begin{bmatrix} O & P & R & P \\\\ Y & T & R & C \\\\ Y & H & A & G \\end{bmatrix}$$",
      "Read column-by-column: \\(\\text{OYY} \\parallel \\text{PTH} \\parallel \\text{RRA} \\parallel \\text{PCG} \\implies \\text{Final Ciphertext} = \\mathbf{\\text{OYYPTHRRAPCG}}\\)."
    ]
  }
];

// Tab 3 Part 2 (LaTeX Typeset): Numerical Modules N8 to N15
const NUMERICALS_PART_2 = [
  {
    id: "N8",
    lectureId: "lec-06",
    lectureRef: "Lecture 6 (DES), Slides 4-22",
    title: "Simplified DES (S-DES): Complete Key Generation, Encryption & Decryption",
    formulaLatex: "\\begin{aligned}\n\\text{Key Generation:} &\\quad K_1 = P_8\\bigl(\\text{LS-}1(P_{10}(K))\\bigr), \\qquad K_2 = P_8\\bigl(\\text{LS-}2(\\text{LS-}1(P_{10}(K)))\\bigr) \\\\\n\\text{Encryption:} &\\quad \\text{CT} = \\text{IP}^{-1}\\Bigl(f_{K_2}\\bigl(\\text{SW}(f_{K_1}(\\text{IP}(\\text{PT})))\\bigr)\\Bigr) \\\\\n\\text{Decryption:} &\\quad \\text{PT} = \\text{IP}^{-1}\\Bigl(f_{K_1}\\bigl(\\text{SW}(f_{K_2}(\\text{IP}(\\text{CT})))\\bigr)\\Bigr) \\\\\n\\text{Feistel Round:} &\\quad f_K(L, R) = \\bigl(L \\oplus P_4(S_0(x_{0..3}) \\parallel S_1(x_{4..7})),\\; R\\bigr), \\quad x = E/P(R) \\oplus \\text{SK}\n\\end{aligned}",
    variables: [
      "Permutations: \\(P_{10}=[3,5,2,7,4,10,1,9,8,6]\\), \\(P_8=[6,3,7,4,8,5,10,9]\\), \\(P_4=[2,4,3,1]\\).",
      "\\(\\text{IP}=[2,6,3,1,4,8,5,7]\\), \\(\\text{IP}^{-1}=[4,1,3,5,7,2,8,6]\\), \\(E/P=[4,1,2,3,2,3,4,1]\\).",
      "S-box indexing for 4-bit block \\((b_1 b_2 b_3 b_4)_2\\): \\(\\text{Row} = (b_1 b_4)_2\\), \\(\\text{Col} = (b_2 b_3)_2\\)."
    ],
    given: "Lecture Example (Slides 10-12 & 22): 10-bit Key \\(K = (1010000010)_2\\), 8-bit Plaintext \\(\\text{PT} = (01110010)_2\\).",
    required: "Generate \\(K_1, K_2\\), perform full S-DES encryption to \\(\\text{CT}\\), and perform full S-DES decryption back to \\(\\text{PT}\\).",
    steps: [
      "Key Generation: Apply \\(P_{10}\\) to \\(K\\), split into two 5-bit halves, apply \\(\\text{LS-}1\\) to each half, apply \\(P_8\\) for \\(K_1\\), then apply \\(\\text{LS-}2\\) to the \\(\\text{LS-}1\\) halves and \\(P_8\\) for \\(K_2\\).",
      "Apply \\(\\text{IP}\\) to 8-bit \\(\\text{PT}\\) and split into \\((L_0, R_0)\\).",
      "Round 1 (\\(f_{K_1}\\)): Expand \\(R_0\\) via \\(E/P\\), XOR with \\(K_1\\), substitute via \\(S_0, S_1\\), apply \\(P_4\\), XOR with \\(L_0\\) to obtain \\(L_1\\); keep \\(R_0\\) unchanged.",
      "Apply Switch \\(\\text{SW}\\) to swap halves \\((R_0, L_1)\\).",
      "Round 2 (\\(f_{K_2}\\)): Repeat \\(f_K\\) with \\(K_2\\), then apply \\(\\text{IP}^{-1}\\) to produce 8-bit \\(\\text{CT}\\).",
      "Decryption: Run \\(\\text{IP} \\to f_{K_2} \\to \\text{SW} \\to f_{K_1} \\to \\text{IP}^{-1}\\)."
    ],
    workedExample: {
      summary: "Full Verified S-DES Trace: K = 1010000010, PT = 01110010 <-> CT = 01110111",
      tables: [
        {
          caption: "S-DES S-Boxes S0 and S1 (Slide 19): Row = (b1 b4), Col = (b2 b3)",
          headers: ["Row \\ Col", "\\(S_0\\) Cols 0, 1, 2, 3", "\\(S_1\\) Cols 0, 1, 2, 3"],
          rows: [
            ["Row 0 (00)", "\\(1\\;(01),\\; 0\\;(00),\\; 3\\;(11),\\; 2\\;(10)\\)", "\\(0\\;(00),\\; 1\\;(01),\\; 2\\;(10),\\; 3\\;(11)\\)"],
            ["Row 1 (01)", "\\(3\\;(11),\\; 2\\;(10),\\; 1\\;(01),\\; 0\\;(00)\\)", "\\(2\\;(10),\\; 0\\;(00),\\; 1\\;(01),\\; 3\\;(11)\\)"],
            ["Row 2 (10)", "\\(0\\;(00),\\; 2\\;(10),\\; 1\\;(01),\\; 3\\;(11)\\)", "\\(3\\;(11),\\; 0\\;(00),\\; 1\\;(01),\\; 0\\;(00)\\)"],
            ["Row 3 (11)", "\\(3\\;(11),\\; 1\\;(01),\\; 3\\;(11),\\; 2\\;(10)\\)", "\\(2\\;(10),\\; 1\\;(01),\\; 0\\;(00),\\; 3\\;(11)\\)"]
          ]
        },
        {
          caption: "Step-by-Step S-DES Key Generation, Encryption & Decryption Table (Slides 10-12, 22)",
          headers: ["Stage", "Exact Computation", "Bit Result"],
          rows: [
            ["KeyGen: \\(P_{10}\\)", "Permute \\(1010000010\\) by \\([3,5,2,7,4,10,1,9,8,6]\\)", "\\(10000\\;01100\\)"],
            ["KeyGen: \\(\\text{LS-}1\\)", "1-bit circular left shift on each 5-bit half", "\\(00001\\;11000\\)"],
            ["KeyGen: \\(K_1\\) (\\(P_8\\))", "Pick \\([6,3,7,4,8,5,10,9]\\) from \\(0000111000\\)", "\\(K_1 = 10100100\\)"],
            ["KeyGen: \\(\\text{LS-}2\\)", "2-bit circular left shift on \\(00001\\;11000\\)", "\\(00100\\;00011\\)"],
            ["KeyGen: \\(K_2\\) (\\(P_8\\))", "Pick \\([6,3,7,4,8,5,10,9]\\) from \\(0010000011\\)", "\\(K_2 = 01000011\\)"],
            ["Enc: \\(\\text{IP}(\\text{PT})\\)", "\\(\\text{IP}(01110010)\\)", "\\(1010\\;1001\\)"],
            ["Enc: R1 \\(E/P \\oplus K_1\\)", "\\(E/P(1001)=11000011 \\oplus 10100100\\)", "\\(0110\\;0111\\)"],
            ["Enc: R1 \\(S_0, S_1, P_4\\)", "\\(S_0[0,3]=10,\\; S_1[1,3]=11 \\implies P_4(1011)=0111\\)", "\\(F = 0111\\)"],
            ["Enc: R1 Output", "\\(L_1 = 1010 \\oplus 0111 = 1101,\\; R_0 = 1001\\)", "\\(1101\\;1001\\)"],
            ["Enc: \\(\\text{SW}\\)", "Swap 4-bit halves", "\\(1001\\;1101\\)"],
            ["Enc: R2 \\(E/P \\oplus K_2\\)", "\\(E/P(1101)=11101011 \\oplus 01000011\\)", "\\(1010\\;1000\\)"],
            ["Enc: R2 \\(S_0, S_1, P_4\\)", "\\(S_0[2,1]=10,\\; S_1[2,0]=11 \\implies P_4(1011)=0111\\)", "\\(F = 0111\\)"],
            ["Enc: R2 Output", "\\(L_2 = 1001 \\oplus 0111 = 1110,\\; R = 1101\\)", "\\(1110\\;1101\\)"],
            ["Enc: \\(\\text{IP}^{-1}\\)", "\\(\\text{IP}^{-1}(11101101)\\)", "\\(\\text{CT} = 01110111\\)"],
            ["Dec: \\(\\text{IP} \\to f_{K_2} \\to \\text{SW} \\to f_{K_1} \\to \\text{IP}^{-1}\\)", "\\(11101101 \\to 10011101 \\to 11011001 \\to 10101001\\)", "\\(\\text{PT} = 01110010\\)"]
          ]
        }
      ],
      notes: [
        "Every bit string matches Slide 22 verbatim, and full decryption back to \\(01110010_2\\) was independently verified."
      ]
    },
    romanUrdu: "S-DES mein 3 rules pakke yaad rakhein: (1) \\(\\text{LS-}2\\) hamesha \\(\\text{LS-}1\\) ke output par lagta hai; (2) S-box mein outer bits \\((b_1 b_4)_2\\) ROW aur inner bits \\((b_2 b_3)_2\\) COLUMN hoti hain; (3) Decryption mein \\(\\text{IP}\\) pehle aur \\(\\text{IP}^{-1}\\) aakhir mein rehta hai, sirf \\(K_2\\) aur \\(K_1\\) ka order reverse hota hai!",
    practiceProblem: "Encrypt \\(\\text{PT} = (10100101)_2\\) using S-DES with 10-bit key \\(K = (0010010111)_2\\). Show \\(K_1, K_2, \\text{IP}, \\text{Round 1}, \\text{SW}, \\text{Round 2}\\), and final \\(\\text{CT}\\).",
    practiceSolutionSteps: [
      "1. Key Generation (\\(K = 0010010111_2\\)):",
      "$$\\begin{aligned} P_{10}(K) &= 10000\\;10111 \\\\ \\text{LS-}1 &= 00001\\;01111 \\implies K_1 = P_8(0000101111) = \\mathbf{00101111} \\\\ \\text{LS-}2 &= 00100\\;11101 \\implies K_2 = P_8(0010011101) = \\mathbf{11101010} \\end{aligned}$$",
      "2. Initial Permutation & Round 1 (\\(\\text{IP}(10100101) = 0111\\;0100\\), so \\(L_0 = 0111,\\; R_0 = 0100\\)):",
      "$$\\begin{aligned} E/P(0100) \\oplus K_1 &= 00101000 \\oplus 00101111 = 0000\\;0111 \\\\ S_0(0000) &= S_0[0,0] = 01, \\quad S_1(0111) = S_1[1,3] = 11 \\implies P_4(0111) = 1110 \\\\ L_1 &= 0111 \\oplus 1110 = 1001 \\implies \\text{After R1: } 1001\\;0100 \\xrightarrow{\\text{SW}} 0100\\;1001 \\end{aligned}$$",
      "3. Round 2 (\\(L = 0100,\\; R = 1001\\)) & Inverse Initial Permutation:",
      "$$\\begin{aligned} E/P(1001) \\oplus K_2 &= 11000011 \\oplus 11101010 = 0010\\;1001 \\\\ S_0(0010) &= S_0[0,1] = 00, \\quad S_1(1001) = S_1[3,0] = 10 \\implies P_4(0010) = 0010 \\\\ L_2 &= 0100 \\oplus 0010 = 0110 \\implies \\text{After R2: } 0110\\;1001 \\xrightarrow{\\text{IP}^{-1}} \\mathbf{00110110_2} \\end{aligned}$$"
    ]
  },
  {
    id: "N9",
    lectureId: "lec-06",
    lectureRef: "Lecture 2, Slide 19; Lecture 6 (DES), Slides 25-36",
    title: "DES Architecture Parameters & Exhaustive Brute-Force Search Timing",
    formulaLatex: "\\begin{aligned}\nN &= 2^k \\quad (\\text{or } 26! \\approx 4.03 \\times 10^{26} \\text{ for monoalphabetic substitution}) \\\\\nT_{\\text{avg}} &= \\frac{N / 2}{\\text{Rate}} = \\frac{2^{k-1}}{\\text{Rate}} \\; \\text{seconds} \\\\\n1 \\text{ year} &\\approx 365.2425 \\times 86{,}400 \\approx 3.1557 \\times 10^7 \\; \\text{seconds}\n\\end{aligned}",
    variables: [
      "\\(k\\): Effective key length in bits (\\(32, 56, 128, 168, 192, 256\\)).",
      "\\(\\text{Rate}\\): Decryptions per second (\\(1/\\mu\\text{s} = 10^6/\\text{s}\\), \\(10^6/\\mu\\text{s} = 10^{12}/\\text{s}\\), \\(10^9/\\text{s}\\), \\(10^{13}/\\text{s}\\))."
    ],
    given: "Both Stallings brute-force tables taught in CEN-451: Lecture 2 Slide 19 and Lecture 6 Slide 36.",
    required: "Verify average exhaustive search times across all key sizes and flag Slide 36's two errata.",
    steps: [
      "Compute total keyspace \\(N = 2^k\\) (or \\(26!\\)).",
      "Halve the keyspace (\\(N/2 = 2^{k-1}\\)) for average search effort.",
      "Convert hardware rate into decryptions per second and divide \\((N/2) / \\text{Rate}\\).",
      "Convert seconds into minutes (\\(\\div 60\\)), hours (\\(\\div 3600\\)), or years (\\(\\div 3.1557 \\times 10^7\\))."
    ],
    workedExample: {
      summary: "Complete Verified Brute-Force Benchmark Tables (Lecture 2 S19 & Lecture 6 S36)",
      tables: [
        {
          caption: "Lecture 2 Slide 19 Table (1/us = 10^6/s and 10^6/us = 10^12/s, Verified)",
          headers: ["Key Size", "Alternative Keys \\(N\\)", "Avg Time at \\(10^6\\)/s", "Avg Time at \\(10^{12}\\)/s"],
          rows: [
            ["32 bits", "\\(2^{32} = 4.3 \\times 10^9\\)", "35.8 minutes", "2.15 milliseconds"],
            ["56 bits (DES)", "\\(2^{56} = 7.2 \\times 10^{16}\\)", "1,142 years", "10.01 hours"],
            ["128 bits (AES)", "\\(2^{128} = 3.4 \\times 10^{38}\\)", "\\(5.4 \\times 10^{24}\\) years", "\\(5.4 \\times 10^{18}\\) years"],
            ["168 bits (3DES)", "\\(2^{168} = 3.7 \\times 10^{50}\\)", "\\(5.9 \\times 10^{36}\\) years", "\\(5.9 \\times 10^{30}\\) years"],
            ["26 chars (Mono)", "\\(26! = 4 \\times 10^{26}\\)", "\\(6.4 \\times 10^{12}\\) years", "\\(6.4 \\times 10^6\\) years"]
          ]
        },
        {
          caption: "Lecture 6 Slide 36 Table (10^9/s and 10^13/s, Errata Flagged)",
          headers: ["Key Size", "Alternative Keys \\(N\\)", "Avg Time at \\(10^9\\)/s", "Avg Time at \\(10^{13}\\)/s"],
          rows: [
            ["56 (DES)", "\\(2^{56} \\approx 7.2 \\times 10^{16}\\)", "\\(2^{55}\\text{ ns} = 1.125\\) years", "1 hour"],
            ["128 (AES)", "\\(2^{128} \\approx 3.4 \\times 10^{38}\\)", "\\(5.3 \\times 10^{21}\\) years", "\\(5.3 \\times 10^{17}\\) years"],
            ["168 (3DES)", "\\(2^{168} \\approx 3.7 \\times 10^{50}\\)", "\\(5.8 \\times 10^{33}\\) years", "\\(5.8 \\times 10^{29}\\) years"],
            ["192 (AES)", "\\(2^{192} \\approx 6.3 \\times 10^{57}\\)", "\\(9.8 \\times 10^{40}\\) years", "\\(9.8 \\times 10^{36}\\) years"],
            ["256 (AES)", "\\(2^{256} \\approx 1.2 \\times 10^{77}\\)", "\\(1.8 \\times 10^{60}\\) years", "\\(1.8 \\times 10^{56}\\) years"],
            ["26 chars (Mono)", "\\(26! \\approx 4 \\times 10^{26}\\) [Slide typo: \\(2!\\)]", "\\(6.3 \\times 10^9\\) years", "\\(6.3 \\times 10^5\\) yr [Slide error: \\(10^6\\)]"]
          ]
        }
      ],
      notes: [
        "Unit check (32-bit at \\(10^6/\\text{s}\\)): \\(2^{31} / 10^6 = 2147.48\\text{ s} = 35.8\\text{ min}\\).",
        "Unit check (56-bit at \\(10^{13}/\\text{s}\\)): \\(2^{55} / 10^{13} = 3602.88\\text{ s} \\approx 1.00\\text{ hour}\\).",
        "Slide 36 Errata: Row 6 misprints \\(2!\\) instead of \\(26!\\) and \\(6.3 \\times 10^6\\) instead of \\(6.3 \\times 10^5\\) years."
      ]
    },
    romanUrdu: "Brute-force timing mein average time hamesha TOTAL keys ke aadhe (\\(2^{k-1}\\)) se nikalta hai. Rate ko hamesha decryptions per second mein convert karein (\\(1/\\mu\\text{s} = 10^6/\\text{s}\\)). Speed \\(10^4\\) guna barhne par time ka exponent exact 4 kam hota hai!",
    practiceProblem: "Calculate the average brute-force search time (in seconds and minutes) for a \\(40\\)-bit symmetric cipher at \\(10^9\\) decryptions per second.",
    practiceSolutionSteps: [
      "Compute total keyspace \\(N = 2^{40}\\) and average trials \\(N / 2 = 2^{39} = 549{,}755{,}813{,}888\\):",
      "$$T_{\\text{avg}} = \\frac{2^{39}}{10^9} = 549.76 \\text{ seconds} = \\frac{549.76}{60} \\approx \\mathbf{9.16 \\text{ minutes}}$$"
    ]
  },
  {
    id: "N10",
    lectureId: "lec-06",
    lectureRef: "Lecture 6 (DES), Slides 38-42",
    title: "Multiple DES (Double-DES, Triple-DES & Meet-in-the-Middle Complexity)",
    formulaLatex: "\\begin{aligned}\n\\text{Double-DES:} &\\quad c = E_{K_2}(E_{K_1}(m)), \\quad M = E_{K_1}(m) = D_{K_2}(c) \\\\\n\\text{MiTM Cost:} &\\quad \\text{Worst-case } \\le 2^k + 2^k = 2^{k+1} \\text{ ops} \\quad (\\text{vs. naive } 2^{2k}) \\\\\n\\text{2-Key 3DES (EDE):} &\\quad c = E_{K_1}\\bigl(D_{K_2}(E_{K_1}(m))\\bigr), \\quad m = D_{K_1}\\bigl(E_{K_2}(D_{K_1}(c))\\bigr) \\\\\n\\text{3-Key 3DES:} &\\quad c = E_{K_3}(E_{K_2}(E_{K_1}(m))) \\;\\; [\\text{NIST/PGP EDE: } E_{K_3}(D_{K_2}(E_{K_1}(m)))]\n\\end{aligned}",
    variables: [
      "\\(k\\): Single-cipher key length (\\(k = 56\\) bits for DES).",
      "\\(M\\): 64-bit intermediate middle text between Stage 1 and Stage 2 of Double-DES."
    ],
    given: "Double-DES with two 56-bit keys \\((K_1, K_2)\\) and two known pairs \\((P_1, C_1),\\, (P_2, C_2)\\).",
    required: "Contrast naive \\(2^{112}\\) search vs. Meet-in-the-Middle \\(2^{57}\\) complexity and verify 2-Key EDE backward compatibility.",
    steps: [
      "Naive Double-DES tries all \\(2^{56} \\times 2^{56} = 2^{112}\\) pairs.",
      "Meet-in-the-Middle splits at \\(M = E_{K_1}(P_1) = D_{K_2}(C_1)\\).",
      "Phase 1: Encrypt \\(P_1\\) under all \\(2^{56}\\) keys \\(K_1\\) and store \\((M, K_1)\\).",
      "Phase 2: Decrypt \\(C_1\\) under each \\(K_2\\) and check table matches; verify candidate pairs on \\((P_2, C_2)\\). Total ops \\(\\le 2^{56} + 2^{56} = 2^{57}\\).",
      "For 2-Key EDE backward compatibility: setting \\(K_1 = K_2\\) yields \\(E_{K_1}(D_{K_1}(E_{K_1}(m))) = E_{K_1}(m)\\)."
    ],
    workedExample: {
      summary: "Multiple-DES Cryptanalytic Complexity Comparison",
      tables: [
        {
          caption: "Single DES vs. Double-DES vs. Triple-DES Security Bounds",
          headers: ["Scheme", "Key Bits", "Naive Brute Force", "Meet-in-the-Middle Cost"],
          rows: [
            ["Single DES", "56", "\\(2^{56}\\)", "N/A (\\(2^{56}\\))"],
            ["Double-DES (2DES)", "112", "\\(2^{112}\\)", "\\(2^{57}\\) ops + \\(2^{56}\\) storage (Broken)"],
            ["Two-Key 3DES (EDE)", "112", "\\(2^{112}\\)", "Resists basic MIM (effective \\(\\le 112\\) bits)"],
            ["Three-Key 3DES", "168", "\\(2^{168}\\)", "\\(2^{112}\\) ops (1 stage vs. 2 stages)"]
          ]
        }
      ],
      notes: [
        "False-positive check: With 64-bit blocks, \\(2^{112 - 64} = 2^{48}\\) false pairs match \\((P_1, C_1)\\); testing a second known pair \\((P_2, C_2)\\) cuts false alarms to \\(2^{48 - 64} = 2^{-16} \\approx 0\\)."
      ]
    },
    romanUrdu: "Meet-in-the-Middle multiplication (\\(2^{56} \\times 2^{56} = 2^{112}\\)) ko addition (\\(2^{56} + 2^{56} = 2^{57}\\)) mein badal deta hai! Isi liye Double-DES 112-bit security nahi deta balkay sirf ~57-bit jitna hi strong rehta hai.",
    practiceProblem: "For a hypothetical \\(40\\)-bit block cipher chained as Double-Cipher \\(c = E_{K_2}(E_{K_1}(m))\\), calculate (a) naive brute-force complexity and (b) worst-case Meet-in-the-Middle complexity.",
    practiceSolutionSteps: [
      "(a) Naive brute-force search over all independent pairs \\((K_1, K_2)\\): $$2^{40} \\times 2^{40} = \\mathbf{2^{80}} \\text{ operations}$$",
      "(b) Meet-in-the-Middle attack (build table of \\(2^{40}\\) forward encryptions, test up to \\(2^{40}\\) backward decryptions): $$2^{40} + 2^{40} = 2 \\times 2^{40} = \\mathbf{2^{41}} \\text{ operations} \\quad (\\text{storage } 2^{40})$$"
    ]
  },
  {
    id: "N11",
    lectureId: "lec-07",
    lectureRef: "Lecture 7 (AES), Slides 19-39",
    title: "AES Round Transformations: SubBytes, ShiftRows, MixColumns in GF(2^8) & AddRoundKey",
    formulaLatex: "\\begin{aligned}\n\\text{GF}(2^8) \\text{ Add:} &\\quad A + B = A \\oplus B \\\\\n\\{02\\} \\cdot A &= \\begin{cases} (a_6 a_5 \\dots a_0 0)_2 & \\text{if } a_7 = 0 \\\\ (a_6 a_5 \\dots a_0 0)_2 \\oplus (0001\\,1011)_2 & \\text{if } a_7 = 1 \\end{cases} \\\\\n\\{03\\} \\cdot A &= A \\oplus (\\{02\\} \\cdot A) \\\\\n\\begin{bmatrix} s'_{0,j} \\\\ s'_{1,j} \\\\ s'_{2,j} \\\\ s'_{3,j} \\end{bmatrix} &= \\begin{bmatrix} 02 & 03 & 01 & 01 \\\\ 01 & 02 & 03 & 01 \\\\ 01 & 01 & 02 & 03 \\\\ 03 & 01 & 01 & 02 \\end{bmatrix} \\begin{bmatrix} s_{0,j} \\\\ s_{1,j} \\\\ s_{2,j} \\\\ s_{3,j} \\end{bmatrix}\n\\end{aligned}",
    variables: [
      "\\(s_{r,c}\\): Byte in Row \\(r \\in \\{0..3\\}\\), Column \\(c \\in \\{0..3\\}\\) of the column-major \\(4 \\times 4\\) State matrix.",
      "\\((0001\\,1011)_2 = \\text{0x1B}\\): Reduction constant corresponding to irreducible polynomial \\(x^8 + x^4 + x^3 + x + 1\\)."
    ],
    given: "Lecture Round Chain (Slides 23, 27, 35-38, 30): Input State \\(\\begin{bmatrix} \\text{EA} & 04 & 65 & 85 \\\\ 83 & 45 & 5\\text{D} & 96 \\\\ 5\\text{C} & 33 & 98 & \\text{B}0 \\\\ \\text{F}0 & 2\\text{D} & \\text{AD} & \\text{C}5 \\end{bmatrix}\\), Round Key \\(\\begin{bmatrix} \\text{AC} & 19 & 28 & 57 \\\\ 77 & \\text{FA} & \\text{D}1 & 5\\text{C} \\\\ 66 & \\text{DC} & 29 & 00 \\\\ \\text{F}3 & 21 & 41 & 6\\text{A} \\end{bmatrix}\\).",
    required: "Verify SubBytes, ShiftRows, MixColumns Column 1 in \\(\\text{GF}(2^8)\\) yielding \\([47, 37, 94, \\text{ED}]^T\\), and AddRoundKey.",
    steps: [
      "SubBytes: Replace each hex byte \\(XY\\) with AES S-box\\([X][Y]\\).",
      "ShiftRows: Circular left-shift Row \\(r\\) by \\(r\\) bytes (\\(r = 0, 1, 2, 3\\)).",
      "MixColumns: Convert bytes to 8-bit binary, apply \\(\\{02\\}\\) (MSB check + conditional XOR \\(\\text{0x1B}\\)) and \\(\\{03\\} = A \\oplus (\\{02\\} \\cdot A)\\), then XOR the four products.",
      "AddRoundKey: Bitwise XOR State with Round Key byte-by-byte."
    ],
    workedExample: {
      summary: "Complete 4-Stage AES Round Verification (Slides 23, 27, 35-38, 30)",
      tables: [
        {
          caption: "Complete AES Forward S-Box (Slide 20, Verified 256/256 FIPS 197)",
          headers: ["x\\y", "0  1  2  3", "4  5  6  7", "8  9  A  B", "C  D  E  F"],
          rows: [
            ["0", "63 7C 77 7B", "F2 6B 6F C5", "30 01 67 2B", "FE D7 AB 76"],
            ["1", "CA 82 C9 7D", "FA 59 47 F0", "AD D4 A2 AF", "9C A4 72 C0"],
            ["2", "B7 FD 93 26", "36 3F F7 CC", "34 A5 E5 F1", "71 D8 31 15"],
            ["3", "04 C7 23 C3", "18 96 05 9A", "07 12 80 E2", "EB 27 B2 75"],
            ["4", "09 83 2C 1A", "1B 6E 5A A0", "52 3B D6 B3", "29 E3 2F 84"],
            ["5", "53 D1 00 ED", "20 FC B1 5B", "6A CB BE 39", "4A 4C 58 CF"],
            ["6", "D0 EF AA FB", "43 4D 33 85", "45 F9 02 7F", "50 3C 9F A8"],
            ["7", "51 A3 40 8F", "92 9D 38 F5", "BC B6 DA 21", "10 FF F3 D2"],
            ["8", "CD 0C 13 EC", "5F 97 44 17", "C4 A7 7E 3D", "64 5D 19 73"],
            ["9", "60 81 4F DC", "22 2A 90 88", "46 EE B8 14", "DE 5E 0B DB"],
            ["A", "E0 32 3A 0A", "49 06 24 5C", "C2 D3 AC 62", "91 95 E4 79"],
            ["B", "E7 C8 37 6D", "8D D5 4E A9", "6C 56 F4 EA", "65 7A AE 08"],
            ["C", "BA 78 25 2E", "1C A6 B4 C6", "E8 DD 74 1F", "4B BD 8B 8A"],
            ["D", "70 3E B5 66", "48 03 F6 0E", "61 35 57 B9", "86 C1 1D 9E"],
            ["E", "E1 F8 98 11", "69 D9 8E 94", "9B 1E 87 E9", "CE 55 28 DF"],
            ["F", "8C A1 89 0D", "BF E6 42 68", "41 99 2D 0F", "B0 54 BB 16"]
          ]
        },
        {
          caption: "MixColumns Column 1 Binary GF(2^8) Proof: [87, 6E, 46, A6]^T -> [47, 37, 94, ED]^T (Slides 36-38)",
          headers: ["Term", "Binary & MSB Check", "\\(\\text{GF}(2^8)\\) Evaluation", "Hex"],
          rows: [
            ["\\(\\{02\\} \\cdot \\{87\\}\\)", "\\(1000\\,0111\\) (MSB \\(=1\\))", "\\((0000\\,1110)_2 \\oplus (0001\\,1011)_2 = 0001\\,0101_2\\)", "\\(\\{15\\}\\)"],
            ["\\(\\{02\\} \\cdot \\{6\\text{E}\\}\\)", "\\(0110\\,1110\\) (MSB \\(=0\\))", "\\(1101\\,1100_2\\) (shift only)", "\\(\\{\\text{DC}\\}\\)"],
            ["\\(\\{03\\} \\cdot \\{6\\text{E}\\}\\)", "\\(\\{6\\text{E}\\} \\oplus (\\{02\\} \\cdot \\{6\\text{E}\\})\\)", "\\(0110\\,1110_2 \\oplus 1101\\,1100_2 = 1011\\,0010_2\\)", "\\(\\{\\text{B}2\\}\\)"],
            ["\\(s'_{0,0}\\)", "\\(\\{15\\} \\oplus \\{\\text{B}2\\} \\oplus \\{46\\} \\oplus \\{\\text{A}6\\}\\)", "\\(00010101 \\oplus 10110010 \\oplus 01000110 \\oplus 10100110 = 0100\\,0111_2\\)", "\\(\\{47\\}\\)"],
            ["\\(s'_{1,0}\\)", "\\(\\{87\\} \\oplus \\{\\text{DC}\\} \\oplus \\{\\text{CA}\\} \\oplus \\{\\text{A}6\\}\\)", "\\(10000111 \\oplus 11011100 \\oplus 11001010 \\oplus 10100110 = 0011\\,0111_2\\)", "\\(\\{37\\}\\)"],
            ["\\(s'_{2,0}\\)", "\\(\\{87\\} \\oplus \\{6\\text{E}\\} \\oplus \\{8\\text{C}\\} \\oplus \\{\\text{F}1\\}\\)", "\\(10000111 \\oplus 01101110 \\oplus 10001100 \\oplus 11110001 = 1001\\,0100_2\\)", "\\(\\{94\\}\\)"],
            ["\\(s'_{3,0}\\)", "\\(\\{92\\} \\oplus \\{6\\text{E}\\} \\oplus \\{46\\} \\oplus \\{57\\}\\)", "\\(10010010 \\oplus 01101110 \\oplus 01000110 \\oplus 01010111 = 1110\\,1101_2\\)", "\\(\\{\\text{ED}\\}\\)"]
          ]
        }
      ],
      notes: [
        "After SubBytes (Slide 23): \\(\\begin{bmatrix} 87 & \\text{F}2 & 4\\text{D} & 97 \\\\ \\text{EC} & 6\\text{E} & 4\\text{C} & 90 \\\\ 4\\text{A} & \\text{C}3 & 46 & \\text{E}7 \\\\ 8\\text{C} & \\text{D}8 & 95 & \\text{A}6 \\end{bmatrix}\\). After ShiftRows (Slide 27): \\(\\begin{bmatrix} 87 & \\text{F}2 & 4\\text{D} & 97 \\\\ 6\\text{E} & 4\\text{C} & 90 & \\text{EC} \\\\ 46 & \\text{E}7 & 4\\text{A} & \\text{C}3 \\\\ \\text{A}6 & 8\\text{C} & \\text{D}8 & 95 \\end{bmatrix}\\).",
        "After MixColumns (Slide 35): \\(\\begin{bmatrix} 47 & 40 & \\text{A}3 & 4\\text{C} \\\\ 37 & \\text{D}4 & 70 & 9\\text{F} \\\\ 94 & \\text{E}4 & 3\\text{A} & 42 \\\\ \\text{ED} & \\text{A}5 & \\text{A}6 & \\text{BC} \\end{bmatrix}\\). After AddRoundKey (Slide 30): \\(\\begin{bmatrix} \\text{EB} & 59 & 8\\text{B} & 1\\text{B} \\\\ 40 & 2\\text{E} & \\text{A}1 & \\text{C}3 \\\\ \\text{F}2 & 38 & 13 & 42 \\\\ 1\\text{E} & 84 & \\text{E}7 & \\text{D}6 \\end{bmatrix}\\)."
      ]
    },
    romanUrdu: "\\(\\text{GF}(2^8)\\) mein \\(\\{02\\} \\cdot A\\) ke liye hamesha ORIGINAL byte ki sab se left bit (MSB \\(a_7\\)) check karein: agar \\(a_7 = 0\\) toh bas 1-bit left shift karein; agar \\(a_7 = 1\\) toh 1-bit left shift kar ke \\(0001\\,1011_2\\) (\\(\\text{0x1B}\\)) se XOR karein! Aur \\(\\{03\\} \\cdot A\\) ke liye bas \\(A \\oplus (\\{02\\} \\cdot A)\\) le lein.",
    practiceProblem: "Complete the Lecture 7 Slide 35 exercise: Verify MixColumns on Column 2 \\([\\text{F}2,\\; 4\\text{C},\\; \\text{E}7,\\; 8\\text{C}]^T\\) and prove it outputs \\([40,\\; \\text{D}4,\\; \\text{E}4,\\; \\text{A}5]^T\\).",
    practiceSolutionSteps: [
      "Precompute \\(\\{02\\}\\) and \\(\\{03\\}\\) products in \\(\\text{GF}(2^8)\\):",
      "$$\\begin{aligned} \\{\\text{F}2\\} = 1111\\,0010_2 \\;(\\text{MSB}=1) &: \\; \\{02\\}\\cdot\\{\\text{F}2\\} = 11100100 \\oplus 00011011 = \\{\\text{FF}\\}, & \\{03\\}\\cdot\\{\\text{F}2\\} &= \\text{F}2 \\oplus \\text{FF} = \\{0\\text{D}\\} \\\\ \\{4\\text{C}\\} = 0100\\,1100_2 \\;(\\text{MSB}=0) &: \\; \\{02\\}\\cdot\\{4\\text{C}\\} = 1001\\,1000_2 = \\{98\\}, & \\{03\\}\\cdot\\{4\\text{C}\\} &= 4\\text{C} \\oplus 98 = \\{\\text{D}4\\} \\\\ \\{\\text{E}7\\} = 1110\\,0111_2 \\;(\\text{MSB}=1) &: \\; \\{02\\}\\cdot\\{\\text{E}7\\} = 11001110 \\oplus 00011011 = \\{\\text{D}5\\}, & \\{03\\}\\cdot\\{\\text{E}7\\} &= \\text{E}7 \\oplus \\text{D}5 = \\{32\\} \\\\ \\{8\\text{C}\\} = 1000\\,1100_2 \\;(\\text{MSB}=1) &: \\; \\{02\\}\\cdot\\{8\\text{C}\\} = 00011000 \\oplus 00011011 = \\{03\\}, & \\{03\\}\\cdot\\{8\\text{C}\\} &= 8\\text{C} \\oplus 03 = \\{8\\text{F}\\} \\end{aligned}$$",
      "Evaluate all 4 output rows via bitwise XOR:",
      "$$\\begin{aligned} s'_{0,1} &= \\{\\text{FF}\\} \\oplus \\{\\text{D}4\\} \\oplus \\{\\text{E}7\\} \\oplus \\{8\\text{C}\\} = \\mathbf{\\{40\\}} \\\\ s'_{1,1} &= \\{\\text{F}2\\} \\oplus \\{98\\} \\oplus \\{32\\} \\oplus \\{8\\text{C}\\} = \\mathbf{\\{\\text{D}4\\}} \\\\ s'_{2,1} &= \\{\\text{F}2\\} \\oplus \\{4\\text{C}\\} \\oplus \\{\\text{D}5\\} \\oplus \\{8\\text{F}\\} = \\mathbf{\\{\\text{E}4\\}} \\\\ s'_{3,1} &= \\{0\\text{D}\\} \\oplus \\{4\\text{C}\\} \\oplus \\{\\text{E}7\\} \\oplus \\{03\\} = \\mathbf{\\{\\text{A}5\\}} \\end{aligned}$$",
      "Verified Output Column \\(= [40,\\; \\text{D}4,\\; \\text{E}4,\\; \\text{A}5]^T\\) (matches Slide 35 exactly)."
    ]
  },
  {
    id: "N12",
    lectureId: "lec-07",
    lectureRef: "Lecture 7 (AES), Slides 42-48, 51-52",
    title: "AES-128 Key Expansion & Full Round-0 / Round-1 Trace",
    formulaLatex: "\\begin{aligned}\nw[i] &= \\begin{cases} w[i-4] \\oplus g\\bigl(w[i-1]\\bigr) & \\text{if } i \\equiv 0 \\pmod 4 \\\\ w[i-4] \\oplus w[i-1] & \\text{if } i \\not\\equiv 0 \\pmod 4 \\end{cases} \\\\\ng(w) &= \\text{SubWord}\\bigl(\\text{RotWord}(w)\\bigr) \\oplus \\bigl[\\text{RC}[j],\\; 00,\\; 00,\\; 00\\bigr] \\qquad (j = i/4) \\\\\n\\text{RC}[1..10] &= \\{01,\\; 02,\\; 04,\\; 08,\\; 10,\\; 20,\\; 40,\\; 80,\\; 1\\text{B},\\; 36\\}\n\\end{aligned}",
    variables: [
      "\\(w[0..43]\\): 44 four-byte words forming Round 0 Key \\((w[0..3])\\) through Round 10 Key \\((w[40..43])\\).",
      "\\(\\text{RotWord}([B_0, B_1, B_2, B_3]) = [B_1, B_2, B_3, B_0]\\); \\(\\text{SubWord}\\) applies the AES S-box to all 4 bytes."
    ],
    given: "Example 1 (Slides 46-48): Round 8 Key \\(w[32..35] = \\text{EA D2 73 21} \\mid \\text{B5 8D BA D2} \\mid \\text{31 2B F5 60} \\mid \\text{7F 8D 29 2F}\\).\nExample 2 (Slides 51-52): Plaintext \\(\\text{\"Two One Nine Two\"}\\), Key \\(\\text{\"Thats my Kung Fu\"}\\).",
    required: "Compute Round 9 Key \\(w[36..39]\\) and reveal the hidden Round 0 State matrix from Slide 52.",
    steps: [
      "Identify the four words of the current round key: \\(w[i-4], w[i-3], w[i-2], w[i-1]\\).",
      "For \\(w[i]\\) (multiple of 4), apply \\(\\text{RotWord}\\), then \\(\\text{SubWord}\\), then XOR leftmost byte with \\(\\text{RC}[i/4]\\), then XOR with \\(w[i-4]\\).",
      "Compute \\(w[i+1], w[i+2], w[i+3]\\) sequentially via \\(w[k] = w[k-4] \\oplus w[k-1]\\)."
    ],
    workedExample: {
      summary: "Round 8 -> Round 9 Key Expansion (Slides 46-48) & Slide 52 Hidden Round 0 Matrix",
      tables: [
        {
          caption: "Computing w[36..39] for Round 9 (j = 36/4 = 9, RC[9] = 1B)",
          headers: ["Step / Word", "Operation", "Hex Result"],
          rows: [
            ["\\(\\text{temp} = w[35]\\)", "Last word of Round 8 key", "\\(\\text{7F 8D 29 2F}\\)"],
            ["\\(\\text{RotWord}(\\text{temp})\\)", "1-byte circular left shift", "\\(\\text{8D 29 2F 7F}\\)"],
            ["\\(\\text{SubWord}\\)", "S-box: 8D->5D, 29->A5, 2F->15, 7F->D2", "\\(\\text{5D A5 15 D2}\\)"],
            ["\\(\\oplus \\text{Rcon}[9]\\)", "\\(\\text{5D A5 15 D2} \\oplus \\text{1B 00 00 00}\\)", "\\(\\text{46 A5 15 D2}\\)"],
            ["\\(w[36]\\)", "\\(w[32](\\text{EA D2 73 21}) \\oplus \\text{46 A5 15 D2}\\)", "\\(\\text{AC 77 66 F3}\\)"],
            ["\\(w[37]\\)", "\\(w[36](\\text{AC 77 66 F3}) \\oplus w[33](\\text{B5 8D BA D2})\\)", "\\(\\text{19 FA DC 21}\\)"],
            ["\\(w[38]\\)", "\\(w[37](\\text{19 FA DC 21}) \\oplus w[34](\\text{31 2B F5 60})\\)", "\\(\\text{28 D1 29 41}\\)"],
            ["\\(w[39]\\)", "\\(w[38](\\text{28 D1 29 41}) \\oplus w[35](\\text{7F 8D 29 2F})\\)", "\\(\\text{57 5C 00 6E}\\)"]
          ]
        }
      ],
      notes: [
        "Verified Round 9 Key \\(= \\text{AC 77 66 F3 19 FA DC 21 28 D1 29 41 57 5C 00 6E}\\).",
        "Slide 51-52 Trace ('Two One Nine Two' / 'Thats my Kung Fu'): Slide 51 misprints ASCII hex \\(\\text{N}=43\\) (true \\(4\\text{E}\\)) and \\(\\text{e}=25\\) (true \\(65\\)). Slide 52 uses the true bytes, and its hidden Round 0 State (under the blue box) is \\(\\begin{bmatrix} 00 & 3\\text{C} & 6\\text{E} & 47 \\\\ 1\\text{F} & 4\\text{E} & 22 & 74 \\\\ 0\\text{E} & 08 & 1\\text{B} & 31 \\\\ 54 & 59 & 0\\text{B} & 1\\text{A} \\end{bmatrix}\\), yielding verified Round 10 ciphertext \\(\\text{29 C3 50 5F 57 14 20 F6 40 22 99 B3 1A 02 D7 3A}\\)."
      ]
    },
    romanUrdu: "Function \\(g\\) sirf har 4th word par lagta hai (\\(w[4], w[8], \\dots, w[36]\\)), aur uska order strict hai: pehle RotWord, phir SubWord, phir \\(\\text{Rcon}[j]\\) (sirf leftmost byte se \\(\\text{RC}[j]\\) XOR hota hai). Baqi 3 words bas seedha \\(w[i-4] \\oplus w[i-1]\\) hote hain!",
    practiceProblem: "From Round 0 Key of \\(\\text{\"Thats my Kung Fu\"}\\) (\\(\\text{54 68 61 74} \\mid \\text{73 20 6D 79} \\mid \\text{20 4B 75 6E} \\mid \\text{67 20 46 75}\\)), compute Round 1 Key \\(w[4..7]\\) using \\(\\text{RC}[1] = 01\\).",
    practiceSolutionSteps: [
      "1. Compute \\(g(w[3])\\) for \\(i = 4\\) (\\(j = 1,\\; \\text{Rcon}[1] = \\text{01 00 00 00}\\)):",
      "$$\\begin{aligned} w[3] &= \\text{67 20 46 75} \\xrightarrow{\\text{RotWord}} \\text{20 46 75 67} \\\\ \\text{SubWord} &= \\text{B7 5A 9D 85} \\quad (20\\to\\text{B7},\\; 46\\to\\text{5A},\\; 75\\to\\text{9D},\\; 67\\to\\text{85}) \\\\ g(w[3]) &= \\text{B7 5A 9D 85} \\oplus \\text{01 00 00 00} = \\mathbf{\\text{B6 5A 9D 85}} \\end{aligned}$$",
      "2. Compute \\(w[4], w[5], w[6], w[7]\\):",
      "$$\\begin{aligned} w[4] &= w[0] \\oplus g(w[3]) = \\text{54 68 61 74} \\oplus \\text{B6 5A 9D 85} = \\mathbf{\\text{E2 32 FC F1}} \\\\ w[5] &= w[1] \\oplus w[4] = \\text{73 20 6D 79} \\oplus \\text{E2 32 FC F1} = \\mathbf{\\text{91 12 91 88}} \\\\ w[6] &= w[2] \\oplus w[5] = \\text{20 4B 75 6E} \\oplus \\text{91 12 91 88} = \\mathbf{\\text{B1 59 E4 E6}} \\\\ w[7] &= w[3] \\oplus w[6] = \\text{67 20 46 75} \\oplus \\text{B1 59 E4 E6} = \\mathbf{\\text{D6 79 A2 93}} \\end{aligned}$$",
      "Verified Round 1 Key \\(= \\text{E2 32 FC F1 91 12 91 88 B1 59 E4 E6 D6 79 A2 93}\\) (matches Slide 51 100%)."
    ]
  },
  {
    id: "N13",
    lectureId: "lec-08",
    lectureRef: "Lecture 8 (8-PublicKey), Slides 21-31",
    title: "RSA Cryptosystem (Key Generation, Encryption & Decryption via Modular Exponentiation)",
    formulaLatex: "\\begin{aligned}\nn &= p \\times q, \\qquad \\phi(n) = (p - 1)(q - 1) \\\\\n1 < e < \\phi(n) &\\quad \\text{with } \\gcd(\\phi(n), e) = 1, \\qquad e \\cdot d \\equiv 1 \\pmod{\\phi(n)} \\\\\nPU &= \\{e, n\\}, \\qquad PR = \\{d, n\\} \\\\\n\\text{Encryption:} &\\quad C = M^e \\bmod n \\quad (0 \\le M < n), \\qquad \\text{Decryption: } M = C^d \\bmod n\n\\end{aligned}",
    variables: [
      "\\(p, q\\): Two distinct secret prime numbers.",
      "\\(n\\): Public RSA modulus; \\(\\phi(n)\\): Euler's totient function (kept private).",
      "\\(e, d\\): Public encryption exponent and private decryption exponent."
    ],
    given: "Lecture Example (Slides 27-30): \\(p = 17,\\; q = 11,\\; e = 7,\\; M = 88\\).\nSlide 31 Practice: \\(p = 3,\\; q = 11,\\; e = 17,\\; M = 32\\) (ASCII space).",
    required: "Generate \\(PU, PR\\), encrypt \\(M \\to C\\), and decrypt \\(C \\to M\\) via modular exponentiation.",
    steps: [
      "Compute \\(n = pq\\) and \\(\\phi(n) = (p-1)(q-1)\\).",
      "Verify \\(1 < e < \\phi(n)\\) and \\(\\gcd(\\phi(n), e) = 1\\).",
      "Solve \\(d = e^{-1} \\bmod \\phi(n)\\) via Extended Euclidean Algorithm.",
      "Decompose exponent into powers of 2 (repeated squaring modulo \\(n\\)) to evaluate \\(C = M^e \\bmod n\\) and \\(M = C^d \\bmod n\\)."
    ],
    workedExample: {
      summary: "Lecture Example (p=17, q=11, e=7, M=88) and Slide 31 Practice Solution",
      tables: [
        {
          caption: "Worked RSA Example (Slides 27-30, Verified Exact)",
          headers: ["Stage", "Mathematical Computation", "Result"],
          rows: [
            ["KeyGen: \\(n, \\phi(n)\\)", "\\(n = 17 \\times 11 = 187,\\; \\phi(n) = 16 \\times 10 = 160\\)", "\\(n = 187,\\; \\phi = 160\\)"],
            ["KeyGen: \\(e, d\\)", "\\(\\gcd(160, 7) = 1;\\; 7 \\times 23 = 161 \\equiv 1 \\pmod{160}\\)", "\\(PU=\\{7,187\\},\\; PR=\\{23,187\\}\\)"],
            ["Powers of \\(88\\)", "\\(88^1=88;\\; 88^2=7744\\equiv 77;\\; 88^4=77^2\\equiv 132 \\pmod{187}\\)", "\\(88,\\; 77,\\; 132\\)"],
            ["Encrypt \\(88^7\\)", "\\((132 \\times 77 \\times 88) \\bmod 187 = 894{,}432 \\bmod 187\\)", "\\(C = 11\\)"],
            ["Powers of \\(11\\)", "\\(11^1=11;\\; 11^2=121;\\; 11^4\\equiv 55;\\; 11^8=55^2\\equiv 33 \\pmod{187}\\)", "\\(11,\\; 121,\\; 55,\\; 33\\)"],
            ["Decrypt \\(11^{23}\\)", "\\((11 \\times 121 \\times 55 \\times 33 \\times 33) \\bmod 187 = 79{,}720{,}245 \\bmod 187\\)", "\\(M = 88\\) (Verified)"]
          ]
        }
      ],
      notes: [
        "Slide 31 Practice Solution (\\(p=3,\\, q=11,\\, e=17,\\, M=32\\)): \\(n = 33,\\; \\phi(n) = 20,\\; d = 17^{-1} \\bmod 20 = 13\\). Since \\(M = 32 \\equiv -1 \\pmod{33}\\), \\(C = 32^{17} \\equiv (-1)^{17} \\equiv 32 \\pmod{33}\\) and \\(M = 32^{13} \\equiv 32 \\pmod{33}\\) (degenerate fixed point)."
      ]
    },
    romanUrdu: "RSA mein 2 rules kabhi mat bhoolein: (1) \\(d\\) hamesha \\(\\bmod\\, \\phi(n)\\) par nikalta hai, \\(\\bmod\\, n\\) par nahi; (2) \\(88^7\\) ya \\(11^{23}\\) ko direct calculator par mat lagayein, balkay repeated squaring (\\(1, 2, 4, 8, 16\\dots\\)) kar ke har step par \\(\\bmod\\, n\\) lete jayein!",
    practiceProblem: "Perform complete RSA Key Generation, Encryption, and Decryption for \\(p = 5,\\; q = 11,\\; e = 3\\), and plaintext \\(M = 9\\).",
    practiceSolutionSteps: [
      "1. Key Generation:",
      "$$n = 5 \\times 11 = 55, \\qquad \\phi(n) = (5-1)(11-1) = 40$$",
      "Check \\(\\gcd(40, 3) = 1\\). Solve \\(3d \\equiv 1 \\pmod{40}\\): \\(3 \\times 27 = 81 = 2(40) + 1 \\implies d = 27\\). Keys: \\(PU = \\{3, 55\\},\\; PR = \\{27, 55\\}\\).",
      "2. Encryption (\\(C = 9^3 \\bmod 55\\)): $$C = 729 \\bmod 55 = 729 - 13(55) = \\mathbf{14}$$",
      "3. Decryption (\\(M = 14^{27} \\bmod 55\\), with \\(27 = 16 + 8 + 2 + 1\\)):",
      "$$\\begin{aligned} 14^1 &\\equiv 14, & 14^2 &= 196 \\equiv 31, & 14^4 &= 31^2 = 961 \\equiv 26 \\\\ 14^8 &= 26^2 = 676 \\equiv 16, & 14^{16} &= 16^2 = 256 \\equiv 36 \\pmod{55} \\end{aligned}$$",
      "$$M = (36 \\times 16 \\times 31 \\times 14) \\bmod 55 = (26 \\times 49) \\bmod 55 = 1274 \\bmod 55 = \\mathbf{9} \\quad (\\text{Verified})$$"
    ]
  },
  {
    id: "N14",
    lectureId: "lec-09",
    lectureRef: "Lecture 9 (Diffie-Hellman), Slides 4-15",
    title: "Diffie-Hellman Key Exchange & Man-in-the-Middle (MiTM) Attack Flow",
    formulaLatex: "\\begin{aligned}\n\\text{Public:} &\\quad q \\text{ (prime)}, \\quad \\alpha < q \\text{ (primitive root of } q) \\\\\n\\text{Public Keys:} &\\quad Y_A = \\alpha^{X_A} \\bmod q, \\qquad Y_B = \\alpha^{X_B} \\bmod q \\\\\n\\text{Shared Secret:} &\\quad K = (Y_B)^{X_A} \\bmod q = (Y_A)^{X_B} \\bmod q = \\alpha^{X_A X_B} \\bmod q \\\\\n\\text{MiTM (Darth):} &\\quad K_2 = (Y_{D2})^{X_A} = (Y_A)^{X_{D2}} \\bmod q, \\qquad K_1 = (Y_{D1})^{X_B} = (Y_B)^{X_{D1}} \\bmod q\n\\end{aligned}",
    variables: [
      "\\(q, \\alpha\\): Global public prime and its primitive root.",
      "\\(X_A, X_B < q\\): Private keys; \\(Y_A, Y_B\\): Public keys exchanged over the channel.",
      "\\(X_{D1}, X_{D2}, Y_{D1}, Y_{D2}\\): Darth's dual private and public keys in MiTM."
    ],
    given: "Lecture Example (Slides 9-12): \\(q = 353,\\; \\alpha = 3,\\; X_A = 97,\\; X_B = 233\\).",
    required: "Compute \\(Y_A, Y_B\\), and shared secret \\(K\\) from both Alice's and Bob's sides.",
    steps: [
      "Factor private exponents into manageable modular powers modulo \\(q\\).",
      "Compute \\(Y_A = \\alpha^{X_A} \\bmod q\\) and \\(Y_B = \\alpha^{X_B} \\bmod q\\).",
      "Compute \\(K = (Y_B)^{X_A} \\bmod q\\) at Alice and \\(K = (Y_A)^{X_B} \\bmod q\\) at Bob; verify both match."
    ],
    workedExample: {
      summary: "Worked Diffie-Hellman Exchange (q = 353, alpha = 3, X_A = 97, X_B = 233)",
      tables: [
        {
          caption: "Modular Exponentiation Steps (Slides 9-12, Verified Exact)",
          headers: ["Quantity", "Exponent Breakdown & Modular Reductions (\\(\\bmod\\, 353\\))", "Result"],
          rows: [
            ["\\(3^{20} \\bmod 353\\)", "Reusable base factor for \\(X_A = 4(20)+17\\) and \\(X_B = 11(20)+13\\)", "\\(73\\)"],
            ["\\(3^{17} \\bmod 353\\)", "Remainder power for Alice", "\\(55\\)"],
            ["\\(Y_A = 3^{97}\\)", "\\((73^4 \\times 55) \\bmod 353\\)", "\\(40\\)"],
            ["\\(3^{13} \\bmod 353\\)", "Remainder power for Bob", "\\(175\\)"],
            ["\\(Y_B = 3^{233}\\)", "\\(73^5 \\equiv 21,\\; 73 \\cdot 175 \\equiv 67 \\implies (21 \\times 21 \\times 67) \\bmod 353 = 29{,}547 \\bmod 353\\)", "\\(248\\)"],
            ["Alice \\(K\\)", "\\(248^{97} \\bmod 353\\)", "\\(160\\)"],
            ["Bob \\(K\\)", "\\(40^{233} \\bmod 353\\)", "\\(160\\)"]
          ]
        }
      ],
      notes: [
        "Verified: \\(3\\) is a primitive root of \\(353\\) (generates all \\(352\\) distinct residues \\(1\\dots 352\\)).",
        "Source Discrepancy Note (Slides 9, 10, 12): Slides dropped superscripts printing \\(397, 3233, 24897, 40233\\) instead of \\(3^{97}, 3^{233}, 248^{97}, 40^{233}\\)."
      ]
    },
    romanUrdu: "Diffie-Hellman mein best self-check yeh hai ke Alice aur Bob dono ka \\(K\\) bilkul identical aana chahiye! Aur MiTM mein yaad rakhein Darth ek nahi balkay DO alag keys banata hai: \\(K_2\\) Alice ke sath aur \\(K_1\\) Bob ke sath.",
    practiceProblem: "Given \\(q = 23,\\; \\alpha = 5,\\; X_A = 6,\\; X_B = 15\\): (a) Find \\(Y_A, Y_B\\), and legitimate shared secret \\(K\\); (b) Suppose Darth runs MiTM with \\(X_{D1} = 4,\\; X_{D2} = 9\\). Find \\(Y_{D1}, Y_{D2}, K_2\\) (Alice-Darth), and \\(K_1\\) (Bob-Darth).",
    practiceSolutionSteps: [
      "(a) Legitimate Exchange (\\(q = 23,\\; \\alpha = 5\\)):",
      "$$\\begin{aligned} Y_A &= 5^6 \\bmod 23 = (5^2)^3 \\bmod 23 = 2^3 = \\mathbf{8} \\\\ Y_B &= 5^{15} \\bmod 23 = (5^8 \\cdot 5^4 \\cdot 5^2 \\cdot 5) \\bmod 23 = (16 \\cdot 4 \\cdot 2 \\cdot 5) \\bmod 23 = 640 \\bmod 23 = \\mathbf{19} \\\\ K &= 19^6 \\bmod 23 \\equiv (-4)^6 = 16^3 = 4096 \\bmod 23 = \\mathbf{2} \\quad (= 8^{15} \\bmod 23) \\end{aligned}$$",
      "(b) Man-in-the-Middle Attack (Darth \\(X_{D1} = 4,\\; X_{D2} = 9\\)):",
      "$$\\begin{aligned} Y_{D1} &= 5^4 \\bmod 23 = \\mathbf{4} \\; (\\text{to Bob}), & Y_{D2} &= 5^9 \\bmod 23 = (16 \\cdot 5) \\bmod 23 = \\mathbf{11} \\; (\\text{to Alice}) \\\\ K_2 \\; (\\text{Alice-Darth}) &= 11^6 \\bmod 23 = 6^3 \\bmod 23 = 216 \\bmod 23 = \\mathbf{9} \\; (= 8^9 \\bmod 23) \\\\ K_1 \\; (\\text{Bob-Darth}) &= 4^{15} \\bmod 23 = (4^3)^5 \\bmod 23 = 18^5 \\bmod 23 = \\mathbf{3} \\; (= 19^4 \\bmod 23) \\end{aligned}$$"
    ]
  },
  {
    id: "N15",
    lectureId: "lec-12",
    lectureRef: "Lectures 10-12 (9-Hash, 10-Hash & Hash PDF Slides 29-37)",
    title: "Simple Hash Functions (XOR & RXOR), Message Auth Usages I-IV & Salted Passwords",
    formulaLatex: "\\begin{aligned}\n\\text{Simple XOR (LRC):} &\\quad C_i = b_{i1} \\oplus b_{i2} \\oplus \\dots \\oplus b_{im} \\qquad (1 \\le i \\le n) \\\\\n\\text{Simple RXOR:} &\\quad H_0 = 0^n, \\qquad H_j = \\text{Rot}_1(H_{j-1}) \\oplus B_j \\quad (1 \\le j \\le m) \\\\\n\\text{Salted Password:} &\\quad \\text{stored} = \\text{salt} \\parallel H(\\text{salt} \\parallel \\text{password})\n\\end{aligned}",
    variables: [
      "\\(n\\): Block/hash width in bits (\\(n = 8\\) in lecture); \\(m\\): number of blocks (\\(m = 6\\)).",
      "\\(\\text{Rot}_1\\): 1-bit circular shift (Left-Shift wraps MSB to LSB; Right-Shift wraps LSB to MSB)."
    ],
    given: "Lecture 12 PDF Example (Slides 31 & 34-36): \\(n = 8\\), 6 blocks \\(B_1=00111011,\\; B_2=11101101,\\; B_3=00101000,\\; B_4=00101011,\\; B_5=01011000,\\; B_6=11001110\\).",
    required: "Compute (a) Plain Bit-by-Bit XOR hash (auditing Slide 31's bit-4 error) and (b) Left-Shift RXOR hash across all 6 blocks.",
    steps: [
      "Plain XOR: Align all \\(m\\) blocks vertically and compute parity per bit column (odd count of 1s \\(\\to 1\\), even \\(\\to 0\\)).",
      "RXOR: Initialize \\(H_0 = 00000000_2\\).",
      "For each block \\(j = 1\\dots m\\), circularly rotate \\(H_{j-1}\\) left by 1 bit (MSB wraps to LSB), then XOR with \\(B_j\\) to obtain \\(H_j\\).",
      "Stop after Block \\(m\\) (do NOT rotate after the final XOR)."
    ],
    workedExample: {
      summary: "Worked Plain XOR (Slide 31 Audit) and Left-Shift RXOR (Slides 34-36 Verified Exact)",
      tables: [
        {
          caption: "Plain Bit-by-Bit XOR Column Parity Audit (Slide 31 Bit-4 Error Flagged)",
          headers: ["Bit Col", "1", "2", "3", "4 (Slide Error)", "5", "6", "7", "8"],
          rows: [
            ["Blocks 1..6", "0,1,0,0,0,1", "0,1,0,0,1,1", "1,1,1,1,0,0", "1,0,0,0,1,0", "1,1,1,1,1,1", "0,1,0,0,0,1", "1,0,0,1,0,1", "1,1,0,1,0,0"],
            ["Count of 1s", "2 (even)", "3 (odd)", "4 (even)", "2 (even)", "6 (even)", "2 (even)", "3 (odd)", "3 (odd)"],
            ["Verified \\(C_i\\)", "0", "1", "0", "0 [Slide: 1]", "0", "0", "1", "1"]
          ]
        },
        {
          caption: "Left-Shift RXOR Complete 6-Block Trace (Slides 34-36, Verified Exact)",
          headers: ["Block", "\\(H_{j-1}\\)", "\\(\\text{RotL}_1(H_{j-1})\\)", "Input \\(B_j\\)", "New \\(H_j\\)"],
          rows: [
            ["Block 1", "\\(00000000\\)", "\\(00000000\\)", "\\(00111011\\)", "\\(00111011\\)"],
            ["Block 2", "\\(00111011\\)", "\\(01110110\\)", "\\(11101101\\)", "\\(10011011\\)"],
            ["Block 3", "\\(10011011\\)", "\\(00110111\\) (MSB 1 -> LSB)", "\\(00101000\\)", "\\(00011111\\)"],
            ["Block 4", "\\(00011111\\)", "\\(00111110\\)", "\\(00101011\\)", "\\(00010101\\)"],
            ["Block 5", "\\(00010101\\)", "\\(00101010\\)", "\\(01011000\\)", "\\(01110010\\)"],
            ["Block 6", "\\(01110010\\)", "\\(11100100\\)", "\\(11001110\\)", "\\(\\mathbf{00101010}\\)"]
          ]
        }
      ],
      notes: [
        "Plain XOR Verified Hash \\(= (01000011)_2\\) (Slide 31 misprints \\(01010011_2\\) due to Bit 4 parity error).",
        "RXOR Verified Final Hash \\(h = (00101010)_2\\) (matches Slides 34-36 on every single bit)."
      ]
    },
    romanUrdu: "RXOR mein hamesha CIRCULAR shift karein: jab \\(10011011\\) ko 1 bit left rotate karenge toh shuru ka '1' gayab nahi hoga balkay aakhir mein ja kar \\(00110111\\) banega! Aur aakhri block ke baad dobara rotate NAHI karna.",
    practiceProblem: "Given four 8-bit blocks \\(B_1 = 10110010,\\; B_2 = 01101101,\\; B_3 = 11001010,\\; B_4 = 00110111\\), compute (a) Simple Bit-by-Bit XOR (LRC) hash and (b) Left-Shift RXOR hash.",
    practiceSolutionSteps: [
      "(a) Simple Bit-by-Bit XOR (count 1s per column: \\([2, 2, 3, 2, 2, 2, 3, 2]\\)):",
      "$$H_{\\text{XOR}} = 10110010 \\oplus 01101101 \\oplus 11001010 \\oplus 00110111 = \\mathbf{00100010_2}$$",
      "(b) Left-Shift RXOR (initialize \\(H_0 = 00000000_2\\)):",
      "$$\\begin{aligned} H_1 &= \\text{RotL}_1(00000000) \\oplus 10110010 = 00000000 \\oplus 10110010 = 10110010_2 \\\\ H_2 &= \\text{RotL}_1(10110010) \\oplus 01101101 = 01100101 \\oplus 01101101 = 00001000_2 \\\\ H_3 &= \\text{RotL}_1(00001000) \\oplus 11001010 = 00010000 \\oplus 11001010 = 11011010_2 \\\\ H_4 &= \\text{RotL}_1(11011010) \\oplus 00110111 = 10110101 \\oplus 00110111 = \\mathbf{10000010_2} \\end{aligned}$$"
    ]
  }
];

window.CEN451_NUMERICALS = { cheatSheet: NUMERICALS_CHEATSHEET, modules: [...NUMERICALS_PART_1, ...NUMERICALS_PART_2] };
