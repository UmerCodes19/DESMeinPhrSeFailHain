// CEN-451: Data Encryption & Security - Complete Comparison Library (33 Comparisons)
window.CEN451_DIFFERENCES = [
  {
    groupId: "diff-fundamentals",
    groupTitle: "1. Security Fundamentals",
    items: [
      {
        id: "cmp-cia",
        title: "Confidentiality vs. Integrity vs. Availability (CIA Triad)",
        lectureRef: "Lecture 1, Slides 9-10, 21-22",
        headers: ["Basis / Criteria", "Confidentiality", "Integrity", "Availability"],
        rows: [
          ["Core Definition", "Maintaining authorized restrictions on information access and disclosure.", "Guarding against improper information modification or destruction, including ensuring nonrepudiation and authenticity.", "Ensuring timely and reliable access to information and computing services when needed."],
          ["Primary Objective", "Prevent unauthorized parties from reading or viewing sensitive data.", "Prevent unauthorized alteration, forgery, or tampering of stored or transmitted data.", "Prevent disruption, slowdowns, or outages for legitimate authorized users."],
          ["Primary Threats (Lecture Taxonomy)", "Snooping (release of message contents) and Traffic analysis (Passive attacks).", "Modification, Masquerading (spoofing), and Replaying (Active attacks).", "Denial of Service (DoS) attacks and non-malicious failures (e.g., 2003 US Blackout)."],
          ["Key Protection Mechanisms", "Symmetric/asymmetric encryption (AES, DES, RSA) and strict access control.", "Cryptographic hash functions, MACs, digital signatures, and File Integrity Monitoring (FIM).", "Redundancy, backups, failover, patching, and DoS mitigation/layering."]
        ],
        romanUrduTakeaway: "Confidentiality data ko chhupata hai (koi parh na sake), Integrity data ko original rakhta hai (koi badal na sake), aur Availability data aur system ko waqt par chalata rehta hai (koi band na kar sake)."
      },
      {
        id: "cmp-threat-vuln",
        title: "Threat vs. Vulnerability",
        lectureRef: "Lecture 1, Slides 6, 13",
        headers: ["Basis / Criteria", "Threat", "Vulnerability"],
        rows: [
          ["Formal Definition", "A possible danger that might exploit a vulnerability, resulting in a security breach and causing harm.", "Any weakness in a system, design, software, or human process that could be exploited to violate security."],
          ["Nature & Origin", "Often external or situational (malicious attacker, malware, natural disaster, or software defect).", "Internal flaw or gap existing inside the system, network, software, or personnel behavior."],
          ["Control & Remediation", "Cannot always be eliminated directly (e.g., you cannot stop hackers from existing); must be anticipated and mitigated.", "Can be directly minimized, patched, or removed through hardening and attack surface reduction."],
          ["Relationship in Risk", "A threat only causes a security incident when it successfully exploits an existing vulnerability.", "An unexploited vulnerability represents latent exposure; removing it neutralizes the corresponding threat vector."]
        ],
        romanUrduTakeaway: "Vulnerability aapke system ki apni kamzori hoti hai (jaise khula port ya weak password), jabke Threat woh bahar ka khatra ya attacker hai jo us kamzori ka faida utha sakta hai."
      },
      {
        id: "cmp-passive-active",
        title: "Passive Attack vs. Active Attack",
        lectureRef: "Lecture 1, Slides 13-22",
        headers: ["Basis / Criteria", "Passive Attack", "Active Attack"],
        rows: [
          ["Definition", "Attempts to learn or make use of information from the system without affecting system resources.", "Attempts to alter system resources, modify a data stream, create a false stream, or disrupt operation."],
          ["Effect on Data", "Zero alteration to transmitted messages or system state; traffic flows normally.", "Alters, delays, reorders, replays, fabricates, or blocks data and services."],
          ["Subtypes", "Release of message contents (snooping) and Traffic analysis.", "Masquerade (spoofing), Replay, Modification, and Denial of Service (DoS)."],
          ["CIA Goal Threatened", "Primarily threatens Confidentiality.", "Threatens Integrity (Modification, Masquerading, Replaying) and Availability (DoS)."],
          ["Defense Strategy", "Very hard to detect (no trace left); emphasis is on PREVENTION via encryption.", "Impossible to prevent absolutely; emphasis is on DETECTION, RECOVERY, and deterrence."]
        ],
        romanUrduTakeaway: "Passive attack mein attacker sirf chup chaap sunta ya dekhta hai (is liye encryption se prevention zaroori hai), jabke Active attack mein woh data ya service ko chherta hai (is liye detection aur recovery zaroori hai)."
      },
      {
        id: "cmp-and-or",
        title: "AND-Node vs. OR-Node in Attack Trees",
        lectureRef: "Lecture 1, Slides 31-33",
        headers: ["Basis / Criteria", "AND-Node", "OR-Node"],
        rows: [
          ["Logical Condition", "ALL child sub-goals under the node must be achieved for the parent goal to succeed.", "AT LEAST ONE child sub-goal under the node is sufficient for the parent goal to succeed."],
          ["Attacker Effort", "Harder for the attacker because multiple prerequisites must all succeed together.", "Easier for the attacker because the weakest single branch compromises the parent goal."],
          ["Defender Strategy", "Blocking just ONE child sub-goal completely defeats the entire AND-branch.", "Defenders must mitigate ALL child sub-goals to fully close off the OR-branch."],
          ["Diagram Representation", "Edges under an AND-node are typically joined by an arc; plain unjoined branches represent OR-nodes (as in Slide 33 Internet Banking tree).", "Standard branching lines without a connecting arc indicate alternative attack paths."]
        ],
        romanUrduTakeaway: "AND-node mein attacker ko SAARE sub-goals poore karne parte hain (defender ek bhi rok le toh attack fail), jabke OR-node mein attacker koi EK bhi rasta pakar kar kamyab ho sakta hai."
      },
      {
        id: "cmp-auth-nonrep",
        title: "Authentication vs. Non-Repudiation",
        lectureRef: "Lecture 1, Slides 11, 24-25; Lecture 8, Slides 12-13",
        headers: ["Basis / Criteria", "Authentication", "Non-Repudiation"],
        rows: [
          ["Core Definition", "Assurance that a communicating entity or message originator is genuine and valid at the time of communication.", "Prevents either sender or receiver from later denying that a message was sent (Origin) or received (Delivery)."],
          ["Who It Protects Against", "Protects communicating parties from an external impersonator (Masquerade/Spoofing).", "Protects sender and receiver from EACH OTHER denying a legitimate transaction later in a dispute."],
          ["Third-Party Verifiability", "Symmetric authentication (e.g., shared secret key K) convinces the receiver, but cannot prove origin to a third-party judge because both sides hold K.", "Requires asymmetric digital signatures (sender's unique private key PR_a) or trusted receipts so an independent third party can verify proof."],
          ["X.800 Security Service Role", "Verifies peer identity and data origin before granting trust or access.", "Provides legally/auditably binding Proof of Origin and Proof of Delivery."]
        ],
        romanUrduTakeaway: "Authentication yeh confirm karta hai ke message sahi bande se aaya hai (impersonator ko rokna), jabke Non-repudiation is baat ka pakka saboot rakhta hai ke sender ya receiver baad mein apne bheje ya mile message se mukar na sakein."
      },
      {
        id: "cmp-spec-perv",
        title: "Specific vs. Pervasive Security Mechanisms (X.800)",
        lectureRef: "Lecture 1, Slide 26",
        headers: ["Basis / Criteria", "Specific Security Mechanisms", "Pervasive Security Mechanisms"],
        rows: [
          ["Scope of Implementation", "Implemented within a specific protocol layer of the OSI/network stack.", "Not specific to any particular protocol layer or single security service."],
          ["Primary Function", "Directly implement targeted X.800 security services such as confidentiality, integrity, or authentication.", "Provide system-wide assurance, monitoring, labeling, and recovery support across layers."],
          ["Representative Examples", "Encipherment (encryption), digital signatures, access control, data integrity checks, traffic padding, routing control.", "Trusted functionality, security labels, event detection, security audit trails, security recovery."],
          ["Coupling to Protocols", "Tightly coupled to packet/message format at a chosen layer (e.g., TLS, IPsec).", "Operate holistically across the entire operating system or enterprise infrastructure."]
        ],
        romanUrduTakeaway: "Specific mechanisms kisi ek khaas protocol layer ke andar lagte hain (jaise encryption ya digital signature), jabke Pervasive mechanisms kisi ek layer se jude nahi hote balkay poore system mein audit, detection aur recovery ke liye kaam karte hain."
      },
      {
        id: "cmp-surfaces",
        title: "Network vs. Software vs. Human Attack Surfaces",
        lectureRef: "Lecture 1, Slides 27-28",
        headers: ["Basis / Criteria", "Network Attack Surface", "Software Attack Surface", "Human Attack Surface"],
        rows: [
          ["Vulnerability Domain", "Network protocols, open ports, wireless receivers, and communication links.", "Application code, utility programs, operating systems, and especially Web server software.", "Personnel, end-users, contractors, and outsiders interacting with organizational processes."],
          ["Common Exploits", "DoS attacks, link disruption, eavesdropping, sniffing, and protocol intruder attacks.", "SQL injection in web forms, malformed incoming data parsing bugs, unpatched OS/server flaws.", "Social engineering (phishing), human configuration error, and malicious trusted insiders."],
          ["Automobile Case Study Examples (Slide 27)", "Bluetooth, V2X DSRC receiver, Remote Key, Passive Keyless Entry, TPMS.", "Remote Link App, OBD II diagnostic interfaces, Airbag/ADAS/Engine ECUs.", "Driver smartphone misuse, physical credential/key theft."],
          ["Reduction Measures", "Close unused ports, segment networks, deploy firewalls and encrypted protocols.", "Input validation, secure coding, code reviews, timely patching, removing unused software.", "Security awareness training, least privilege, multi-factor authentication, insider monitoring."]
        ],
        romanUrduTakeaway: "Network surface mein open ports aur protocols ki kamzoriyan aati hain, Software surface mein apps/web servers ke bugs (jaise SQL injection), aur Human surface mein insaani ghaltiyan, social engineering aur insiders aate hain."
      }
    ]
  },
  {
    groupId: "diff-crypto-foundations",
    groupTitle: "2. Cryptography & Cryptanalysis Foundations",
    items: [
      {
        id: "cmp-cryptology",
        title: "Cryptography vs. Cryptanalysis vs. Cryptology",
        lectureRef: "Lecture 2, Slides 3, 15-16",
        headers: ["Basis / Criteria", "Cryptography", "Cryptanalysis", "Cryptology"],
        rows: [
          ["Definition", "The science and art of designing encryption schemes to create secret codes and secure communications.", "The science and art of breaking ciphers to deduce plaintext or secret keys without authorized access.", "The overarching discipline encompassing BOTH cryptography and cryptanalysis together."],
          ["Primary Goal", "Protect confidentiality, integrity, and authenticity of information.", "Identify weaknesses in algorithms or implementations to recover plaintext or keys.", "Advance overall mathematical and practical understanding of secure systems."],
          ["Typical Practitioner Role", "Cipher designers and security engineers building standards (e.g., AES, RSA).", "Security researchers, evaluators, and adversaries testing ciphers (COA, KPA, CPA, CCA, Differential/Linear).", "Academic and applied cryptologists who both design and rigorously stress-test schemes."],
          ["Relationship", "Defensive half (code-making).", "Offensive/analytical half (code-breaking).", "Complete umbrella field (Cryptography + Cryptanalysis)."]
        ],
        romanUrduTakeaway: "Cryptography codes banane ka ilm hai, Cryptanalysis un codes ko todne ka ilm hai, aur Cryptology in dono ko mila kar poora subject kehlata hai."
      },
      {
        id: "cmp-sym-asym",
        title: "Symmetric-Key vs. Asymmetric-Key Encryption",
        lectureRef: "Lecture 2, Slides 4-6; Lecture 8, Slides 2, 11",
        headers: ["Basis / Criteria", "Symmetric-Key (Conventional)", "Asymmetric-Key (Public-Key)"],
        rows: [
          ["Keys Required", "Single shared secret key K used for both encryption and decryption.", "Mathematically matched pair: Public Key (PU) and Private Key (PR)."],
          ["Needed to Work (Slide 11)", "Same algorithm and same secret key shared between sender and receiver over a secure channel.", "Sender and receiver each hold one key from the matched pair (never the same key); PR is generated locally and never transmitted."],
          ["Needed for Security (Slide 11)", "Key must stay secret; algorithm + ciphertext samples must not reveal key.", "One key (PR) must stay secret; algorithm + PU + ciphertext samples must not reveal PR."],
          ["Speed & Computational Overhead", "Very fast and low overhead; ideal for hardware chips and bulk data.", "Computationally expensive (modular exponentiation on huge integers)."],
          ["Primary Practical Use (Lec 2 S6)", "Bulk encryption of blocks or streams of ANY size (files, messages, passwords, keys).", "Small data blocks: symmetric key exchange, digital signatures (signing hashes), and PKI certificates."],
          ["Course Examples", "Caesar, Additive, Multiplicative, Hill, Vernam, OTP, Transposition, S-DES, DES, 3DES, AES.", "RSA, Diffie-Hellman (key exchange), DSS (signatures), Elliptic Curve (ECC)."]
        ],
        romanUrduTakeaway: "Symmetric mein ek hi shared secret key hoti hai aur yeh bohot fast hone ki wajah se bade files/messages encrypt karti hai; Asymmetric mein Public/Private key pair hota hai jo slow hota hai lekin key distribution aur digital signatures ka masla hal karta hai."
      },
      {
        id: "cmp-sub-transp",
        title: "Substitution Cipher vs. Transposition Cipher",
        lectureRef: "Lecture 2, Slides 12-13; Lecture 3, Slide 3; Lecture 4, Slide 2",
        headers: ["Basis / Criteria", "Substitution Cipher", "Transposition Cipher"],
        rows: [
          ["Core Operation", "Replaces each plaintext symbol (letter or bit pattern) with a different ciphertext symbol.", "Rearranges (permutes) the positions of plaintext symbols without changing their values."],
          ["Character Identity", "Original plaintext letters are altered into new letters.", "Exact same plaintext letters appear in the ciphertext in a scrambled order."],
          ["Effect on Letter Frequency", "Monoalphabetic shifts/permutes the frequency curve; Polyalphabetic flattens frequencies.", "Single-letter frequencies remain 100% identical to the original English plaintext."],
          ["Modern Cipher Role", "Provides Confusion (e.g., DES S-boxes, AES SubBytes).", "Provides Diffusion (e.g., DES IP/P permutations, AES ShiftRows)."],
          ["Classical Examples", "Caesar, Additive, Multiplicative, Hill, Vernam, One-Time Pad.", "Keyless Rail/Table, Keyed Block, Columnar, Double Transposition."]
        ],
        romanUrduTakeaway: "Substitution mein letters khud badal kar naye letters ban jate hain (jaise a -> D), jabke Transposition mein letters wahi rehte hain bas unki seats/positions shuffle ho jati hain."
      },
      {
        id: "cmp-block-stream",
        title: "Block Cipher vs. Stream Cipher",
        lectureRef: "Lecture 2, Slides 12, 14; Lecture 3, Slide 39; Lecture 6-7",
        headers: ["Basis / Criteria", "Block Cipher", "Stream Cipher"],
        rows: [
          ["Processing Unit", "Processes plaintext in fixed-size blocks (e.g., 8-bit S-DES, 64-bit DES, 128-bit AES), emitting one output block per input block.", "Processes plaintext continuously one element (bit or byte) at a time as data arrives."],
          ["Padding Requirement", "Requires padding if the final plaintext block is shorter than the fixed block size (e.g., bogus 'z' in Hill/Transposition).", "No block padding needed; ciphertext length matches plaintext bit length exactly."],
          ["Key Reuse / Keystream", "Same block key (expanded into round subkeys) transforms each block.", "Combines each plaintext bit with a continuous keystream bit (e.g., c_i = p_i XOR k_i)."],
          ["Error Propagation", "A 1-bit error in a ciphertext block typically scrambles the entire decrypted block (strong avalanche).", "A 1-bit error in ciphertext affects only that single corresponding decrypted bit."],
          ["Course Examples", "Hill Cipher, Keyed Transposition, S-DES, DES, 3DES, AES.", "Vernam Cipher, One-Time Pad (OTP)."]
        ],
        romanUrduTakeaway: "Block cipher data ko fixed-size chunks (blocks) mein jama kar ke encrypt karta hai (jaise DES/AES), jabke Stream cipher data ko lagataar ek-ek bit ya character ke hisaab se encrypt karta chala jata hai (jaise Vernam/OTP)."
      },
      {
        id: "cmp-cryptanalysis-4",
        title: "Ciphertext-Only vs. Known-Plaintext vs. Chosen-Plaintext vs. Chosen-Ciphertext Attacks",
        lectureRef: "Lecture 2, Slides 16-24",
        headers: ["Basis / Criteria", "Ciphertext-Only (COA)", "Known-Plaintext (KPA)", "Chosen-Plaintext (CPA)", "Chosen-Ciphertext (CCA)"],
        rows: [
          ["Information Known", "Encryption algorithm + intercepted Ciphertext only.", "Algorithm + Ciphertext + one or more earlier (Plaintext, Ciphertext) pairs.", "Algorithm + Ciphertext + attacker-CHOSEN plaintext and its resulting ciphertext.", "Algorithm + Ciphertext + attacker-CHOSEN ciphertext and its decrypted plaintext."],
          ["Attacker Capability", "Passive eavesdropping on the channel only.", "Passive observation plus access to historical decrypted/known message pairs.", "Can trick or access the sender/encryption oracle to encrypt chosen messages.", "Can access the receiver/decryption oracle to decrypt chosen ciphertexts."],
          ["Difficulty for Attacker", "Hardest attack (least information); only weak ciphers fail COA.", "Moderately easier than COA.", "Easier still; attacker selects structured plaintexts to isolate key behavior.", "Very powerful; targets decryption side directly (often relevant to public-key schemes)."],
          ["Course Attack Examples", "Brute-force, statistical frequency attack on Additive/Monoalphabetic ciphers.", "Hill cipher K = X^-1 Y attack; Meet-in-the-Middle attack on Double-DES.", "Differential cryptanalysis (choosing plaintext pairs with specific bit differences).", "Oracle attacks against unpadded RSA decryption."]
        ],
        romanUrduTakeaway: "Jaise jaise attacker ke paas zyada control aata hai, attack asaan hota jata hai: COA mein sirf ciphertext hota hai (sab se mushkil), KPA mein purana PT-CT pair mil jata hai, CPA mein attacker apni marzi ka plaintext encrypt karwata hai, aur CCA mein apni marzi ka ciphertext decrypt karwata hai."
      },
      {
        id: "cmp-uncond-comp",
        title: "Unconditionally Secure vs. Computationally Secure",
        lectureRef: "Lecture 2, Slide 25; Lecture 3, Slides 41-42",
        headers: ["Basis / Criteria", "Unconditionally Secure", "Computationally Secure"],
        rows: [
          ["Formal Criterion", "Impossible to decrypt ciphertext regardless of how much time or computing power the attacker possesses.", "Either (1) cost of breaking exceeds value of information, OR (2) time to break exceeds useful lifetime of information."],
          ["Information-Theoretic Basis", "Ciphertext contains zero statistical information about the plaintext (every plaintext is equally probable).", "Ciphertext mathematically determines the plaintext/key, but finding it requires infeasible computation."],
          ["Key Requirements", "Requires a truly random, single-use key at least as long as the plaintext.", "Uses compact reusable keys (e.g., 128-bit AES or 2048-bit RSA)."],
          ["Vulnerability to Future Hardware", "Completely immune even to infinite computing power or quantum computers.", "Security margins erode over time as hardware/algorithms improve (e.g., 56-bit DES became insecure)."],
          ["Course Examples", "One-Time Pad (OTP) ONLY.", "AES, 3DES, RSA, Diffie-Hellman (with sufficiently large keys/primes)."]
        ],
        romanUrduTakeaway: "Unconditionally secure cipher (sirf One-Time Pad) infinite computer power se bhi nahi toot sakta, jabke Computationally secure cipher (jaise AES/RSA) technically toda ja sakta hai lekin itna mehenga ya slow hota hai ke data ki value ya lifetime khatam ho jati hai."
      },
      {
        id: "cmp-eq-cong",
        title: "Equality (=) vs. Congruence (≡ mod n)",
        lectureRef: "Lecture 5, Slides 34-36",
        headers: ["Basis / Criteria", "Equality (=)", "Congruence (≡ mod n)"],
        rows: [
          ["Mapping Cardinality", "One-to-one relation: each integer equals only itself.", "Many-to-one relation (equivalence classes): infinitely many integers in Z map to the same residue in Z_n."],
          ["Mathematical Condition", "a = b means a - b = 0.", "a ≡ b (mod n) means n divides (a - b), i.e., a mod n = b mod n."],
          ["Domain & Target", "Operates over the infinite set of integers Z.", "Partitions Z into n residue classes corresponding to Z_n = {0, 1, ..., n - 1}."],
          ["Cryptographic Role", "Standard arithmetic where products grow unbounded and cause overflow.", "Keeps all cipher values bounded inside a fixed finite alphabet or modulus (Z_26, Z_n, GF(2^8))."]
        ],
        romanUrduTakeaway: "Equality (=) one-to-one hoti hai (2 sirf 2 ke barabar hai), jabke Congruence (≡ mod 10) many-to-one hai jahan -8, 2, 12, aur 22 sab ek hi residue '2' ke congruent hote hain."
      }
    ]
  },
  {
    groupId: "diff-classical",
    groupTitle: "3. Classical Ciphers",
    items: [
      {
        id: "cmp-mono-poly",
        title: "Monoalphabetic Cipher vs. Polyalphabetic Cipher",
        lectureRef: "Lecture 3, Slides 4, 22-25",
        headers: ["Basis / Criteria", "Monoalphabetic Cipher", "Polyalphabetic Cipher"],
        rows: [
          ["Symbol Relationship", "Strictly one-to-one: a plaintext letter always maps to the exact same ciphertext letter everywhere.", "One-to-many: the same plaintext letter can encrypt to different ciphertext letters at different positions."],
          ["Position Dependence", "Output depends ONLY on the plaintext character, independent of its position.", "Output depends on BOTH the plaintext character(s) and their position/subkey stream k = {k_1, k_2, ...}."],
          ["Frequency Analysis Resistance", "Very weak: preserves English single-letter, digram, and trigram frequencies directly.", "Much stronger against simple single-letter frequency analysis because letter frequencies are hidden/flattened."],
          ["Example Transformation", "'hello' -> 'KHOOR' (both 'l's become 'O').", "In Hill or Vernam, repeated 'a' may become 'D' at one position and 'N' at another."],
          ["Course Examples", "Caesar, Additive, Multiplicative, General 26! Monoalphabetic Substitution.", "Hill Cipher, Vernam Cipher, One-Time Pad."]
        ],
        romanUrduTakeaway: "Monoalphabetic mein ek letter hamesha ek hi code banta hai (is liye frequency analysis se foran toot jata hai), jabke Polyalphabetic mein position badalne se usi letter ka code badal jata hai."
      },
      {
        id: "cmp-add-mult",
        title: "Additive (Caesar) Cipher vs. Multiplicative Cipher",
        lectureRef: "Lecture 3, Slides 5-14",
        headers: ["Basis / Criteria", "Additive (Caesar) Cipher", "Multiplicative Cipher"],
        rows: [
          ["Encryption Formula", "C = (P + k) mod 26 (Caesar fixes k = 3).", "C = (P x k) mod 26."],
          ["Decryption Formula", "P = (C - k) mod 26 (uses additive inverse -k).", "P = (C x k^-1) mod 26 (uses modular multiplicative inverse k^-1 mod 26)."],
          ["Valid Key Domain", "All k in Z_26; 25 useful keys (k = 1..25; k = 0 is identity).", "Only k in Z_26* where gcd(k, 26) = 1: 12 keys {1,3,5,7,9,11,15,17,19,21,23,25} (11 useful keys; k = 1 is identity)."],
          ["Effect on 'a' (00)", "Shifts 'a' (00) to letter k.", "Always maps 'a' (00) to 'A' (00) because 0 x k = 0 for every key!"],
          ["Brute-Force Keyspace", "25 useful keys (trivially broken).", "11 useful keys (even smaller keyspace than Additive!)."]
        ],
        romanUrduTakeaway: "Additive cipher mein key add hoti hai aur 25 useful keys hoti hain, jabke Multiplicative cipher mein key multiply hoti hai aur sirf 12 keys (gcd(k, 26) = 1) valid hoti hain kyunke decryption ke liye k^-1 mod 26 chahiye."
      },
      {
        id: "cmp-vernam-otp",
        title: "Vernam Cipher vs. One-Time Pad (OTP)",
        lectureRef: "Lecture 3, Slides 39-42",
        headers: ["Basis / Criteria", "Vernam Cipher", "One-Time Pad (OTP)"],
        rows: [
          ["Relationship", "Foundational binary bitwise-XOR stream cipher (c_i = p_i XOR k_i).", "Strict theoretical improvement of the Vernam cipher enforcing perfect randomness and single-use keys."],
          ["Key Generation & Reuse", "Uses a long keyword/keystream generator; if the keystream repeats or is reused, security collapses.", "Key MUST be truly random, at least as long as the message, used for ONLY ONE message, and immediately discarded."],
          ["Security Guarantee", "Security depends entirely on the quality/non-repetition of keystream construction.", "Provably unconditionally secure (unbreakable even with infinite computational resources)."],
          ["Practicality", "More practical when paired with pseudorandom keystream generators.", "Impractical for general use due to massive true-random key generation and equal-length key distribution."]
        ],
        romanUrduTakeaway: "Vernam cipher bitwise XOR ka mechanism hai (jismein keystream generator use ho sakta hai), jabke One-Time Pad Vernam par 3 sakht shartein lagata hai: truly random key, message jitni lambi, aur sirf EK baar use ho kar destroy."
      },
      {
        id: "cmp-keyless-keyed",
        title: "Keyless Transposition vs. Keyed Transposition Cipher",
        lectureRef: "Lecture 4, Slides 2-7",
        headers: ["Basis / Criteria", "Keyless Transposition", "Keyed Transposition"],
        rows: [
          ["Use of Secret Key", "Uses NO permutation key; sender and receiver only agree on a fixed geometric rule (e.g., 4 columns).", "Divides plaintext into fixed-size blocks and uses a secret permutation key (e.g., 3,1,4,5,2) to reorder each block."],
          ["Scrambling Pattern", "Regular predictable stride (e.g., every 4th character: 01, 05, 09, 13).", "Irregular key-controlled permutation inside each block; harder to guess without knowing the key."],
          ["Padding Handling", "Last row may remain partially empty (as in 'meet me at the park' 4x4 table).", "Last block is padded with bogus characters (e.g., 'z') so every block has exact key length."],
          ["Cryptanalytic Strength", "Very weak; once the number of columns is guessed, plaintext is immediately readable.", "Stronger than keyless alone, and combines with keyless row/column reading to form Columnar Transposition."]
        ],
        romanUrduTakeaway: "Keyless transposition mein sirf table ke columns par agree kar ke seedha row-to-column read karte hain, jabke Keyed transposition mein har fixed block ke andar secret permutation key se positions shuffle hoti hain."
      },
      {
        id: "cmp-single-double-transp",
        title: "Single Columnar Transposition vs. Double Transposition",
        lectureRef: "Lecture 4, Slides 8-12",
        headers: ["Basis / Criteria", "Single Columnar Transposition", "Double Transposition"],
        rows: [
          ["Number of Passes", "One pass: Write row-by-row -> Permute columns -> Read column-by-column.", "Two successive passes: Plaintext -> Middle-text -> Final Ciphertext."],
          ["Intermediate Output", "Produces final ciphertext directly after one table permutation.", "Produces an intermediate 'Middle-text' which is fed row-by-row into a second transposition."],
          ["Cryptanalytic Resistance", "Vulnerable to anagramming and column-length analysis because adjacent row characters maintain structured spacing.", "Significantly stronger; destroys regular row/column spacing left after the first pass."],
          ["Computation Effort", "Half the encryption and decryption steps of Double Transposition.", "Requires applying both encryption and decryption pipelines twice (double effort)."]
        ],
        romanUrduTakeaway: "Single columnar transposition ek hi dafa columns shuffle karta hai, jabke Double transposition pehle pass se banne wale 'Middle-text' ko dobara transpose kar ke positional patterns ko aur zyada tod deta hai."
      }
    ]
  },
  {
    groupId: "diff-des-aes",
    groupTitle: "4. DES, Multiple DES, and AES",
    items: [
      {
        id: "cmp-sdes-des",
        title: "Simplified DES (S-DES) vs. Full DES",
        lectureRef: "Lecture 6, Slides 4-30",
        headers: ["Basis / Criteria", "Simplified DES (S-DES)", "Full DES"],
        rows: [
          ["Block Size", "8 bits (split into 4-bit L and 4-bit R).", "64 bits (split into 32-bit L and 32-bit R)."],
          ["Key Size & Keyspace", "10-bit key (2^10 = 1,024 keys).", "56-bit effective key from 64-bit input via PC-1 (2^56 ≈ 7.2 x 10^16 keys)."],
          ["Number of Rounds & Subkeys", "2 Feistel rounds using two 8-bit subkeys (K1, K2).", "16 Feistel rounds using sixteen 48-bit subkeys (K1..K16)."],
          ["S-Boxes", "Two 4x4 S-boxes (S0, S1) mapping 4 bits -> 2 bits each.", "Eight 4x16 S-boxes (S1..S8) mapping 6 bits -> 4 bits each."],
          ["Purpose & Security", "Educational teaching cipher; trivially broken by brute force in microseconds.", "Former NIST national standard; broken today by modern hardware (~1 hr at 10^13/s)."]
        ],
        romanUrduTakeaway: "S-DES aur DES ka andaruni Feistel design bilkul same hai, bas S-DES parhne aur haath se solve karne ke liye chota model hai (8-bit block, 10-bit key, 2 rounds) jabke asli DES 64-bit block, 56-bit key aur 16 rounds par chalta hai."
      },
      {
        id: "cmp-des-2des-3des",
        title: "DES vs. Double-DES (2DES) vs. Triple-DES (3DES)",
        lectureRef: "Lecture 6, Slides 25, 35-42",
        headers: ["Basis / Criteria", "Single DES", "Double-DES (2DES)", "Triple-DES (3DES)"],
        rows: [
          ["Encryption Formula", "c = E_K(m)", "c = E_K2(E_K1(m))", "2-Key EDE: c = E_K1(D_K2(E_K1(m))) or 3-Key (slide EEE / NIST EDE)"],
          ["Nominal Key Length", "56 bits", "112 bits (two 56-bit keys)", "112 bits (2-key) or 168 bits (3-key)"],
          ["Effective Security Against Attacks", "56 bits (2^56 brute force; broken in ~1 hour at 10^13/s).", "~57 bits due to Meet-in-the-Middle (MIM) attack (barely stronger than single DES!).", "~112 bits (3-key resists MIM up to 2^112; 2-key also much stronger than 2DES)."],
          ["Performance Speed", "Baseline (1x DES execution).", "2x slower than single DES.", "3x slower than single DES (superseded by faster AES)."],
          ["Practical Adoption", "Obsolete / insecure.", "Never widely adopted due to MIM vulnerability.", "Used historically in PGP and banking/finance until phased out for AES."]
        ],
        romanUrduTakeaway: "Single DES ki 56-bit key brute-force se toot gayi, Double-DES Meet-in-the-Middle attack se sirf 2^57 mein toot gaya, aur Triple-DES ne 3 stages laga kar security ko 112-bit tak barhaya lekin 3x slow hone ki wajah se AES ne usay replace kar diya."
      },
      {
        id: "cmp-2key-3key-3des",
        title: "Two-Key Triple-DES (EDE) vs. Three-Key Triple-DES",
        lectureRef: "Lecture 6, Slides 41-42",
        headers: ["Basis / Criteria", "Two-Key 3DES (EDE)", "Three-Key 3DES"],
        rows: [
          ["Number of Independent Keys", "2 independent 56-bit keys (K1, K2); K1 is reused at Stage 1 and Stage 3.", "3 independent 56-bit keys (K1, K2, K3)."],
          ["Total Key Length", "112 bits (56 x 2).", "168 bits (56 x 3)."],
          ["Encryption Formula (Lecture Slide 41)", "c = E_K1(D_K2(E_K1(m))) (EDE mode).", "Slide 41 writes c = E_K3(E_K2(E_K1(m))) (EEE); NIST/PGP standard uses EDE: E_K3(D_K2(E_K1(m)))."],
          ["Backward Compatibility with DES", "Built-in: setting K1 = K2 gives E_K1(D_K1(E_K1(m))) = E_K1(m).", "Requires EDE form with K1 = K2 = K3 (not compatible in pure EEE form)."],
          ["Security & Usage", "Lower key storage cost; effective security <= 112 bits (smaller against chosen-plaintext attacks).", "Stronger effective security (112 bits against Meet-in-the-Middle); used in Pretty Good Privacy (PGP)."]
        ],
        romanUrduTakeaway: "Two-Key 3DES mein sirf do keys (112 bits) E-D-E order mein lagti hain jo K1 = K2 rakhne par single DES se backward-compatible ban jata hai, jabke Three-Key 3DES mein 3 alag keys (168 bits) hoti hain jo PGP mein use hoti hain."
      },
      {
        id: "cmp-des-aes-struct",
        title: "DES Feistel Structure vs. AES Non-Feistel Structure",
        lectureRef: "Lecture 6, Slides 25-30; Lecture 7, Slides 3, 9, 14-17",
        headers: ["Basis / Criteria", "DES (Feistel Network)", "AES (Non-Feistel / Substitution-Permutation)"],
        rows: [
          ["Block Processing Per Round", "Splits 64-bit block into two 32-bit halves (L, R); each round modifies only HALF the block (L) and swaps.", "Processes the ENTIRE 128-bit block in parallel as a 4x4 byte State matrix every round."],
          ["Block & Key Sizes", "64-bit block; 56-bit key.", "128-bit block; 128-, 192-, or 256-bit keys."],
          ["Number of Rounds", "Fixed 16 rounds.", "Variable: 10 (AES-128), 12 (AES-192), or 14 (AES-256) rounds + initial Round 0 AddRoundKey."],
          ["Encryption vs. Decryption Algorithm", "Identical algorithm structure; only round subkeys are applied in reverse (K16..K1).", "NOT identical: decryption requires distinct inverse stages (InvSubBytes, InvShiftRows, InvMixColumns) in reverse order."],
          ["Round Operations", "Bit-level permutations (IP, E, P) + 8 S-boxes + XOR.", "Byte-level matrix operations: SubBytes (16x16 S-box), ShiftRows, MixColumns in GF(2^8), AddRoundKey."],
          ["Software/Hardware Speed", "Bit-level permutations are slow in software.", "Byte/word-oriented design is extremely fast in both software and hardware."]
        ],
        romanUrduTakeaway: "DES ek Feistel cipher hai jo har round mein aadhe block (32 bits) ko badalta hai aur decryption ke liye bilkul wahi algorithm ulte keys ke sath chalata hai; AES Non-Feistel hai jo poore 128-bit State matrix ko ek sath transform karta hai aur decryption ke liye alag inverse stages use karta hai."
      },
      {
        id: "cmp-aes-versions",
        title: "AES-128 vs. AES-192 vs. AES-256",
        lectureRef: "Lecture 7, Slides 3, 8-9",
        headers: ["Basis / Criteria", "AES-128", "AES-192", "AES-256"],
        rows: [
          ["Cipher Key Size (words / bytes / bits)", "4 words / 16 bytes / 128 bits", "6 words / 24 bytes / 192 bits", "8 words / 32 bytes / 256 bits"],
          ["Plaintext Block & Round Key Size", "4 words / 16 bytes / 128 bits (Fixed)", "4 words / 16 bytes / 128 bits (Fixed)", "4 words / 16 bytes / 128 bits (Fixed)"],
          ["Number of Rounds (N)", "10 rounds (9 full + 1 final)", "12 rounds (11 full + 1 final)", "14 rounds (13 full + 1 final)"],
          ["Expanded Key Size (words / bytes)", "44 words / 176 bytes (11 round keys)", "52 words / 208 bytes (13 round keys)", "60 words / 240 bytes (15 round keys)"],
          ["Brute-Force Keyspace (Lec 6 S36)", "2^128 ≈ 3.4 x 10^38 keys", "2^192 ≈ 6.3 x 10^57 keys", "2^256 ≈ 1.2 x 10^77 keys"]
        ],
        romanUrduTakeaway: "Teeno AES versions mein block size aur round key size hamesha 128 bits hi rehta hai: farq sirf key length (128/192/256), rounds (10/12/14), aur expanded key words (44/52/60) ka hota hai."
      }
    ]
  },
  {
    groupId: "diff-public-key",
    groupTitle: "5. Public-Key Cryptography & Key Exchange",
    items: [
      {
        id: "cmp-pk-modes",
        title: "Public-Key Confidentiality Mode vs. Authentication Mode (and Combined Mode)",
        lectureRef: "Lecture 8, Slides 6-17",
        headers: ["Basis / Criteria", "Confidentiality Mode", "Authentication Mode (Digital Signature)", "Combined Mode (Double Use)"],
        rows: [
          ["Sender's Encryption Key", "RECIPIENT's Public Key (PU_b): Y = E(PU_b, X).", "SENDER's Private Key (PR_a): Y = E(PR_a, X).", "First PR_a, then PU_b: Z = E(PU_b, E(PR_a, X))."],
          ["Receiver's Decryption Key", "RECIPIENT's Private Key (PR_b): X = D(PR_b, Y).", "SENDER's Public Key (PU_a): X = D(PU_a, Y).", "First PR_b, then PU_a: X = D(PU_a, D(PR_b, Z))."],
          ["Confidentiality Provided?", "Yes (only recipient holds PR_b).", "No (anyone with PU_a can decrypt and read X).", "Yes (outer layer locked under PU_b)."],
          ["Authentication / Signature?", "No (anyone with PU_b could send a message pretending to be A).", "Yes (only A holds PR_a to create Y).", "Yes (inner layer signed under PR_a)."],
          ["Computational Cost", "2 asymmetric operations (1 enc + 1 dec).", "2 asymmetric operations (1 sign + 1 verify).", "4 asymmetric operations (double overhead)."]
        ],
        romanUrduTakeaway: "Confidentiality ke liye receiver ki PUBLIC key se encrypt karo (sirf receiver apni private key se kholega); Authentication ke liye apni PRIVATE key se sign karo (har koi aapki public key se verify karega); aur dono chahiye toh pehle sign karo phir encrypt karo."
      },
      {
        id: "cmp-rsa-dh-dss-ecc",
        title: "RSA vs. Diffie-Hellman vs. DSS vs. Elliptic Curve (ECC)",
        lectureRef: "Lecture 8, Slides 18-26; Lecture 9, Slides 3-14",
        headers: ["Basis / Criteria", "RSA", "Diffie-Hellman (DH)", "DSS (Digital Signature Std)", "Elliptic Curve (ECC)"],
        rows: [
          ["Encryption / Decryption", "Yes", "No", "No", "Yes"],
          ["Digital Signature", "Yes", "No", "Yes", "Yes"],
          ["Key Exchange", "Yes", "Yes", "No", "Yes"],
          ["Underlying Hard Problem", "Factoring large composite modulus n = pq.", "Discrete Logarithm Problem modulo large prime q.", "Discrete Logarithm Problem (DSA family).", "Elliptic Curve Discrete Logarithm Problem (ECDLP)."],
          ["Primary Course Role", "General-purpose public-key cipher and signature scheme.", "Dedicated symmetric session-key exchange protocol.", "Dedicated digital signature standard only.", "Compact general-purpose public-key alternative."]
        ],
        romanUrduTakeaway: "RSA aur Elliptic Curve all-rounders hain (teeno kaam karte hain), Diffie-Hellman sirf Key Exchange ke liye hai, aur DSS sirf Digital Signature ke liye hai."
      },
      {
        id: "cmp-bf-mim-mitm",
        title: "Brute-Force Attack vs. Meet-in-the-Middle (MIM) vs. Man-in-the-Middle (MiTM)",
        lectureRef: "Lecture 2, Slide 15; Lecture 6, Slide 39; Lecture 9, Slides 13-15; Lecture 10, Slide 9",
        headers: ["Basis / Criteria", "Brute-Force Attack", "Meet-in-the-Middle (MIM)", "Man-in-the-Middle (MiTM)"],
        rows: [
          ["Attack Mechanism", "Exhaustively tries every possible key until intelligible plaintext (or matching public key) is found.", "Known-plaintext time-memory tradeoff encrypting from P and decrypting from C to collide on middle text M.", "Active network impersonation intercepting traffic between Alice and Bob and substituting attacker's own keys or hashes."],
          ["Passive or Active?", "Passive (offline computation on captured ciphertext or public parameters).", "Passive offline cryptanalysis using known (P, C) pairs.", "Active attack (attacker sits live on the communication channel altering messages)."],
          ["Primary Targets in Course", "Additive (25 keys), S-DES (2^10), DES (2^56), small-prime Diffie-Hellman.", "Double-DES (reduces 2^112 down to ~2^57 operations and 2^56 table storage).", "Unauthenticated Diffie-Hellman (Darth sets up K1 & K2) and unprotected Hash M || H(M)."],
          ["Primary Countermeasure", "Use sufficiently large key lengths or large primes (e.g., AES-128+, large DH prime q).", "Use Triple-DES (3DES) or switch to AES with a larger single key.", "Authenticate peers and hashes using Digital Signatures, Public-Key Certificates, or Hash Usages I-IV."]
        ],
        romanUrduTakeaway: "Brute-Force mein har possible key try ki jati hai; Meet-in-the-Middle Double-DES ke beech wale Middle-text M ko dono taraf se match kar ke todta hai; aur Man-in-the-Middle ek active attacker (Darth) hai jo live network ke beech baith kar keys ya messages badal deta hai."
      }
    ]
  },
  {
    groupId: "diff-hashing",
    groupTitle: "6. Cryptographic Hash Functions & Applications",
    items: [
      {
        id: "cmp-hash-enc",
        title: "Cryptographic Hash Function vs. Encryption",
        lectureRef: "Lecture 2, Slide 2; Lecture 10, Slides 2-4; Lecture 11, Slide 2",
        headers: ["Basis / Criteria", "Cryptographic Hash Function", "Encryption (Symmetric / Asymmetric)"],
        rows: [
          ["Reversibility", "Strictly ONE-WAY (irreversible): original message M cannot be recovered from h = H(M).", "TWO-WAY (reversible): ciphertext C must be decrypted back to exact plaintext M using a key."],
          ["Output Length", "Always FIXED-SIZE digest regardless of input size (e.g., 256 bits for SHA-256).", "Output length grows proportionally with plaintext length."],
          ["Secret Key Requirement", "Keyless by itself (uses no key; a secret is only added externally in Usage-III/HMAC).", "Always requires a secret key (symmetric) or key pair (asymmetric)."],
          ["Primary Security Goal", "Data Integrity (fingerprinting files, passwords, message digests).", "Data Confidentiality (and authentication in asymmetric/MAC modes)."]
        ],
        romanUrduTakeaway: "Encryption two-way hoti hai (key se wapas plaintext mil jata hai aur Confidentiality deti hai), jabke Hash function one-way hota hai (hamesha fixed-size fingerprint deta hai, reverse nahi ho sakta, aur Integrity check karta hai)."
      },
      {
        id: "cmp-hash-props",
        title: "Preimage Resistance vs. Second-Preimage Resistance vs. Collision Resistance",
        lectureRef: "Lecture 10, Slide 4; Lecture 11, Slide 3",
        headers: ["Basis / Criteria", "Preimage Resistance (One-Way)", "Second-Preimage Resistance (Weak Collision)", "Collision Resistance (Strong Collision)"],
        rows: [
          ["Formal Statement", "Given a hash value h, it is computationally infeasible to find ANY input M such that H(M) = h.", "Given a specific input M1 (and its hash H(M1)), it is infeasible to find a DIFFERENT input M2 != M1 such that H(M2) = H(M1).", "It is computationally infeasible to find ANY TWO distinct inputs M1 != M2 (both chosen freely) such that H(M1) = H(M2)."],
          ["What Attacker Controls", "Hash h is fixed; attacker searches for any matching input M.", "First input M1 is fixed; attacker searches for a forged substitute M2.", "Attacker has total freedom to construct BOTH M1 and M2."],
          ["Relative Strength", "Baseline one-way property.", "Stronger than preimage; implied automatically by Collision Resistance.", "Strongest property (hardest to guarantee because of birthday-paradox attacks)."],
          ["Key Security Application", "Protects one-way OS password files from leaking passwords if stolen.", "Prevents forging an alternate password or tampered file matching an existing stored hash.", "Prevents an attacker from crafting a benign contract M1 and malicious contract M2 with the same hash before signing."]
        ],
        romanUrduTakeaway: "Preimage (one-way) ka matlab hash dekh kar password/input na nikal sakein; Second-preimage ka matlab ek fixed file M1 ki jagah doosri file M2 same hash ke sath na bana sakein; aur Collision resistance sab se sakht hai ke koi si bhi do alag files M1, M2 same hash na de sakein."
      },
      {
        id: "cmp-hash-usages",
        title: "Message Authentication Hash Usages: Usage-I vs. Usage-II vs. Usage-III vs. Usage-IV",
        lectureRef: "Lecture 10, Slides 11-15",
        headers: ["Basis / Criteria", "Usage-I", "Usage-II", "Usage-III", "Usage-IV"],
        rows: [
          ["Transmitted Construction", "E(K, [M || H(M)])", "M || E(K, H(M))", "M || H(M || S)", "E(K, [M || H(M || S)])"],
          ["Secret Material Shared", "Symmetric key K.", "Symmetric key K.", "Shared secret value S (never transmitted).", "Both shared secret S AND symmetric key K."],
          ["Encryption Applied To", "Entire message M plus hash H(M).", "ONLY the short fixed-size hash H(M).", "NONE (zero encryption; hash-only).", "Entire message M plus keyed hash H(M || S)."],
          ["Confidentiality?", "Yes (M is encrypted).", "No (M travels in plaintext).", "No (M travels in plaintext).", "Yes (M is encrypted)."],
          ["Authentication & Cost", "User + Message Auth; highest encryption cost.", "Authentication only; low encryption overhead.", "Authentication only; fastest (no encryption needed).", "Confidentiality + Auth; highest protection & cost."]
        ],
        romanUrduTakeaway: "Usage-I aur IV poore message ko encrypt kar ke Confidentiality + Auth dono dete hain; Usage-II sirf hash ko encrypt kar ke overhead bachata hai; aur Usage-III encryption ke baghair sirf shared secret S mila kar fast authentication deta hai."
      },
      {
        id: "cmp-salt-unsalt",
        title: "Salted vs. Unsalted Password Hashing",
        lectureRef: "Lecture 11, Slides 2-4",
        headers: ["Basis / Criteria", "Unsalted Password Hashing", "Salted Password Hashing"],
        rows: [
          ["Storage Format", "stored = H(password)", "stored = salt || H(salt || password)"],
          ["Identical Passwords Across Users", "Two users with the same password produce the EXACT SAME stored hash (leaking duplicate passwords).", "Each user gets a unique random salt, so identical passwords produce COMPLETELY DIFFERENT hashes."],
          ["Resistance to Rainbow Tables", "Vulnerable: attacker looks up stolen hashes directly in precomputed rainbow tables.", "Defeats precomputed rainbow tables completely (attacker must brute-force each user's salt individually)."],
          ["Storage & Secrecy Overhead", "Stores hash only.", "Stores non-secret random salt alongside the hash (minimal storage cost, huge security gain)."]
        ],
        romanUrduTakeaway: "Unsalted hashing mein same password ka hash hamesha same aata hai aur rainbow tables se foran toot jata hai; Salted hashing har user ke sath ek unique non-secret random salt jod kar rainbow tables ko bekaar bana deti hai."
      },
      {
        id: "cmp-fim-av",
        title: "File Integrity Monitoring (FIM) vs. Hash-Based Antivirus Detection",
        lectureRef: "Lecture 11, Slides 5-7",
        headers: ["Basis / Criteria", "File Integrity Monitoring (FIM)", "Hash-Based Antivirus (AV) Detection"],
        rows: [
          ["Core Question Answered", "'Has this known-good critical file on MY system been tampered with?'", "'Does this scanned file match a KNOWN-BAD malware fingerprint?'"],
          ["Database Model", "Allowlist / Baseline database of YOUR OWN clean system files, configs, and web pages.", "Blocklist / Signature database of known malware hashes (e.g., SHA-256) published by security analysts."],
          ["Alert Trigger Condition", "Alert raised on MISMATCH (new hash != baseline hash).", "Alert/quarantine triggered on MATCH (file hash FOUND in known-bad blocklist)."],
          ["Named Tools / Scope", "Tripwire, AIDE (Linux), OSSEC, Wazuh, Windows System File Checker (SFC), download checksums.", "Endpoint/cloud antivirus scanners performing download/open/scheduled hash lookups."]
        ],
        romanUrduTakeaway: "FIM aapki apni clean files ka baseline rakhta hai aur hash MISMATCH hone par alert deta hai (tampering pakarna), jabke Antivirus known-bad malware ka blocklist rakhta hai aur hash MATCH hone par file ko quarantine karta hai."
      },
      {
        id: "cmp-xor-rxor",
        title: "Simple XOR Hash (LRC) vs. Rotated XOR (RXOR) Hash",
        lectureRef: "Lecture 12 (PDF Pages 1-8 / Slides 29-36)",
        headers: ["Basis / Criteria", "Simple Bit-by-Bit XOR (LRC)", "Rotated XOR (RXOR)"],
        rows: [
          ["Core Operation", "XORs every n-bit block directly column-by-column: C_i = b_{i1} XOR ... XOR b_{im}.", "Initializes hash to 0, then performs a 1-bit circular shift (Left or Right) on the running hash before XORing each block."],
          ["Bit-Position Interaction", "Each output bit C_i depends ONLY on bit column i across blocks (independent parity bits).", "Circular rotation mixes bits across different column positions on every block."],
          ["Handling Predictable Data", "Weak on predictably formatted data (e.g., ASCII text regularities) and insensitive to swapping block order.", "Randomizes input regularities and makes the hash sensitive to block order."],
          ["Lecture Worked Result (Same 6 Blocks)", "Verified XOR = 01000011 (Slide 31 misprints 01010011).", "Verified Left-Shift RXOR = 00101010 (Slides 34-36 exact)."]
        ],
        romanUrduTakeaway: "Plain XOR har column ka seedha parity bit nikalta hai jo predictable data aur swapped blocks par kamzor hai, jabke RXOR har block se pehle hash ko 1 bit circularly rotate kar ke bits ko aapas mein randomize kar deta hai."
      }
    ]
  }
];
