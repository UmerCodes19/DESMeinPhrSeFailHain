// CEN-451: Data Encryption & Security - Extracted Lecture Diagrams & Roman Urdu Walkthroughs
// Auto-assembled from verified extracted lecture figures (64 diagrams across Lectures 1-12).

(function () {
// Diagrams Part 1: Lectures 1 to 5 (30 Diagrams)
const DIAGRAMS_PART_1 = [
  {
    lectureId: "diag-lec-01",
    lectureLabel: "Lecture 1: Introduction to Information Security",
    items: [
      {
        id: "diag-L01-S09",
        title: "The CIA Triad (Security Goals)",
        slideRef: "Lecture 1, Slide 9",
        image: "assets/diagrams/L01-S09.png",
        romanUrdu: "Is triangle diagram ke center mein 'Data and services' rakhe gaye hain aur iske teenon sides information security ke teen buniyadi goals dikhate hain: Confidentiality (left side) ka matlab hai ke data sirf authorized log parh sakein; Integrity (right side) ka matlab hai ke data raste mein ya storage mein koi unauthorized banda badal ya kharab na kar sake; aur Availability (bottom side) ka matlab hai ke jab bhi legitimate user ko system ya data chahiye ho woh waqt par available ho. Teeno sides aapas mein jude hue hain kyunke ek bhi side toote toh poori security compromise ho jati hai.",
        keyTakeaway: "Exam mein agar CIA Triad draw karne ko kaha jaye toh teenon sides (Confidentiality, Integrity, Availability) ke beech 'Data and services' lazmi likhein."
      },
      {
        id: "diag-L01-S14a",
        title: "Passive Attack: Release of Message Contents",
        slideRef: "Lecture 1, Slide 14 (Top)",
        image: "assets/diagrams/L01-S14a.png",
        romanUrdu: "Is diagram mein Bob (left) Internet ya kisi communication network ke zariye Alice (right) ko message bhej raha hai. Upar baitha attacker Darth beech ki line ko tap kar ke chup chaap message parh raha hai ('read contents of message from Bob to Alice'). Notice karein ke Darth sirf upar ki taraf arrow se data read kar raha hai, wapas network mein kuch inject ya modify nahi kar raha! Isi wajah se na Bob ko pata chalta hai aur na Alice ko. Yeh ek Passive Attack hai jo Confidentiality todta hai.",
        keyTakeaway: "Passive attack mein sirf ek outgoing arrow Darth ki taraf jata hai (no modification), is liye iska hal detection nahi balkay encryption (prevention) hai."
      },
      {
        id: "diag-L01-S14b",
        title: "Active Attack: Replay Attack",
        slideRef: "Lecture 1, Slide 14 (Bottom)",
        image: "assets/diagrams/L01-S14b.png",
        romanUrdu: "Is diagram mein dekhein ke Bob se Alice ki taraf message ja raha hai. Pehle Darth (upar) us message ko capture karta hai (upar jata hua arrow), aur phir kuch der baad usi captured message ko dobara Alice ki taraf bhej deta hai (neeche aata hua arrow). Misal ke taur par agar Bob ne bank ko 'Transfer Rs. 50,000' bheja tha, toh Darth wahi authentic message dobara replay kar ke double transfer karwa sakta hai! Kyunke Darth network mein naya traffic inject kar raha hai, yeh Active Attack hai.",
        keyTakeaway: "Replay attack mein 3 raste active hote hain: original message Bob -> Alice, capture Bob -> Darth, aur retransmission Darth -> Alice."
      },
      {
        id: "diag-L01-S21",
        title: "Taxonomy of Security Attacks on the CIA Triad",
        slideRef: "Lecture 1, Slide 21",
        image: "assets/diagrams/L01-S21.png",
        romanUrdu: "Yeh Forouzan hierarchy tree saare 6 main security attacks ko seedha CIA Triad ke teen goals ke neeche group karta hai. Left green box mein Snooping aur Traffic analysis hain jo 'Threat to confidentiality' (Passive) hain. Center green box mein Modification, Masquerading, aur Replaying hain jo 'Threat to integrity' (Active) hain. Right green box mein Denial of service (DoS) hai jo 'Threat to availability' (Active) hai.",
        keyTakeaway: "2-3-1 rule yaad rakhein: 2 Confidentiality (Snooping, Traffic analysis), 3 Integrity (Modification, Masquerading, Replaying), 1 Availability (DoS)."
      },
      {
        id: "diag-L01-S27",
        title: "Automobile Attack Surfaces",
        slideRef: "Lecture 1, Slide 27",
        image: "assets/diagrams/L01-S27.png",
        romanUrdu: "Yeh diagram ek modern connected car ko example bana kar samjhata hai ke 'Attack Surface' kya hoti hai. Car par jo 15 labels lage hain (jaise Smartphone, Remote Link App, OBD II port, USB, Bluetooth, V2X receiver, Remote Key, Passive Keyless Entry, TPMS, aur Steering/Braking/Airbag/Engine ECUs), yeh sab woh reachable points hain jahan se hacker car ke computer system mein ghus sakta hai. Jitne zyada external interfaces honge, attack surface utni bari aur risk utna zyada hoga.",
        keyTakeaway: "Attack surface = tamam reachable entry points ka majmooa. (Note: graphic mein 'DSRB' typo hai; standard automotive term 'DSRC' hota hai.)"
      },
      {
        id: "diag-L01-S29",
        title: "Layering (Defense in Depth) vs. Attack Surface Risk Matrix",
        slideRef: "Lecture 1, Slide 29",
        image: "assets/diagrams/L01-S29.png",
        romanUrdu: "Is 2x2 matrix mein horizontal axis par 'Attack surface' (left = Small, right = Large) aur vertical axis par 'Layering' yaani Defense in Depth (bottom = Deep, top = Shallow) dikhaya gaya hai. Agar aapka attack surface chota ho AUR multiple security layers (Deep layering) lagi hon, toh bottom-left box mein 'Low security risk' milta hai. Lekin agar attack surface bara ho aur layering kam (Shallow) ho, toh top-right box mein 'High security risk' hota hai. Baqi dono corners Medium risk dikhate hain.",
        keyTakeaway: "Minimum risk sirf tab milta hai jab Small Attack Surface + Deep Layering (Defense in Depth) dono ek sath apply kiye jayein."
      },
      {
        id: "diag-L01-S33",
        title: "Internet Banking Authentication Attack Tree",
        slideRef: "Lecture 1, Slide 33",
        image: "assets/diagrams/L01-S33.png",
        romanUrdu: "Yeh attack tree left se right phailta hai. Sab se left par Root Node hai: 'Bank account compromise' (attacker ka final goal). Is se 5 main branches nikalti hain: (1) User credential compromise, (2) Injection of commands, (3) User credential guessing, (4) Security policy violation, aur (5) Known authenticated session ka istemal. Jitne bhi GREY SHADED boxes hain (total 17) woh Leaf Nodes hain, yaani woh actual starting actions jin se attacker attack shuru karta hai, jo teen domains mein divided hain: UT/U (User Terminal/User), CC (Communications Channel), aur IBS (Internet Banking Server). Kyunke koi AND-arc nahi bana, is tree mein saare branching nodes OR-nodes hain.",
        keyTakeaway: "Root = ultimate attack goal; Shaded boxes = 17 leaf initiation techniques (10 UT/U, 4 CC, 3 IBS)."
      }
    ]
  },
  {
    lectureId: "diag-lec-02",
    lectureLabel: "Lecture 2: Basic Cryptography & Cryptanalysis",
    items: [
      {
        id: "diag-L02-S04",
        title: "Symmetric Encryption Flow (Same Key)",
        slideRef: "Lecture 2, Slide 4",
        image: "assets/diagrams/L02-S04.png",
        romanUrdu: "Is diagram mein left se right Plain Text aata hai, blue 'Secret Key' ke sath Encryption hoti hai aur scrambled Cipher Text ban jata hai. Phir receiver side par bilkul WAHI same blue Secret Key Decryption mein lagti hai aur original Plain Text wapas aa jata hai. Upar likha 'Same Key' dikhata hai ke sender aur receiver dono ke paas ek hi secret key ki identical copy honi chahiye.",
        keyTakeaway: "Symmetric = single shared secret key for both encryption and decryption."
      },
      {
        id: "diag-L02-S05",
        title: "Asymmetric Encryption Flow (Public & Private Key Pair)",
        slideRef: "Lecture 2, Slide 5",
        image: "assets/diagrams/L02-S05.png",
        romanUrdu: "Is diagram mein upar 'Different Keys' (green aur blue key ka pair) dikhaya gaya hai. Left par sender green 'Public Key' se Plain Text ko encrypt kar ke Cipher Text banata hai, aur right par receiver uski matching blue 'Private Key' (diagram mein 'Secret Key' likha hai) se decrypt kar ke wapas Plain Text nikalta hai. Public key sab ko di ja sakti hai, lekin decryption wali private key sirf receiver ke paas rehti hai.",
        keyTakeaway: "Asymmetric = two mathematically related keys (encrypt with one, decrypt with the other)."
      },
      {
        id: "diag-L02-S07",
        title: "Simplified Model of Symmetric Encryption",
        slideRef: "Lecture 2, Slide 7",
        image: "assets/diagrams/L02-S07.png",
        romanUrdu: "Yeh Stallings ka formal symmetric model hai. Left par Plaintext input X, Encryption algorithm (jaise AES) mein jata hai jahan upar se shared secret key K milti hai. Output par transmitted ciphertext Y = E(K, X) nikalta hai. Receiver side par Decryption algorithm (jo encryption ka exact reverse hai) usi shared key K ko use kar ke X = D(K, Y) compute karta hai aur original Plaintext output deta hai.",
        keyTakeaway: "Standard exam notation: Y = E(K, X) for encryption and X = D(K, Y) for decryption."
      },
      {
        id: "diag-L02-S08",
        title: "Detailed Symmetric Cryptosystem Model with Secure Channel & Cryptanalyst",
        slideRef: "Lecture 2, Slide 8",
        image: "assets/diagrams/L02-S08.png",
        romanUrdu: "Is detailed model mein do ahem nayi cheezein dikhayi gayi hain. Neeche dekhein: 'Key Source' se secret key K sender ke encryption box ko milti hai aur ek alag 'Secure Channel' (cylinder) ke zariye receiver ke decryption box tak pahunchayi jati hai, kyunke key ko public channel par nahi bheja ja sakta. Upar dekhein: 'Cryptanalyst' public channel se transmitted ciphertext Y = E(K, X) intercept karta hai aur us se plaintext ka andaza (X_hat) ya key ka andaza (K_hat) lagane ki koshish karta hai.",
        keyTakeaway: "Key distribution ke liye alag Secure Channel zaroori hai, aur Cryptanalyst Y ko dekh kar X_hat aur K_hat estimate karta hai."
      },
      {
        id: "diag-L02-S16",
        title: "Taxonomy of Cryptanalysis Attacks",
        slideRef: "Lecture 2, Slide 16",
        image: "assets/diagrams/L02-S16.png",
        romanUrdu: "Yeh hierarchy chart batata hai ke cryptanalyst ke paas kitni information mojood hai, is buniyad par cryptanalysis attacks ki 4 main types hain: left se right dekhein toh Ciphertext-only (sab se kam info, sab se mushkil), Known-plaintext, Chosen-plaintext, aur Chosen-ciphertext (sab se zyada control).",
        keyTakeaway: "Charon cryptanalysis attack models ka order: COA -> KPA -> CPA -> CCA."
      },
      {
        id: "diag-L02-S17",
        title: "Ciphertext-Only Attack (COA) Diagram",
        slideRef: "Lecture 2, Slide 17",
        image: "assets/diagrams/L02-S17.png",
        romanUrdu: "Is diagram mein Alice Bob ko encrypted Ciphertext (blue document) bhej rahi hai. Beech mein Eve sirf is transmitted Ciphertext ki copy uthati hai aur usay apne 'Analyze' box mein daal kar Plaintext (white document) nikalne ki koshish karti hai. Eve ke paas koi purana plaintext sample nahi hota, sirf ciphertext hota hai, is liye yeh sab se mushkil attack hai.",
        keyTakeaway: "COA mein Eve ke paas sirf Ciphertext hota hai (Brute-force, Statistical, ya Pattern attack use hota hai)."
      },
      {
        id: "diag-L02-S20",
        title: "Known-Plaintext Attack (KPA) Diagram",
        slideRef: "Lecture 2, Slide 20",
        image: "assets/diagrams/L02-S20.png",
        romanUrdu: "Yahan Alice se Bob ko naya Ciphertext ja raha hai aur Eve usay tap kar rahi hai, lekin neeche yellow 'Previous pair' box dekhein: Eve ke paas pehle se koi purana Plaintext-Ciphertext pair (white <-> blue) mojood hai jo usi secret key se bana tha. Eve is previous pair ko dashed arrow ke zariye 'Analyze' box mein feed karti hai takay key ya naya plaintext asani se tod sake (jaise Hill Cipher mein K = X^-1 Y).",
        keyTakeaway: "KPA mein attacker ke paas intercepted ciphertext ke ilawa kam az kam ek purana (Plaintext, Ciphertext) pair hota hai."
      },
      {
        id: "diag-L02-S21",
        title: "Chosen-Plaintext Attack (CPA) Diagram",
        slideRef: "Lecture 2, Slide 21",
        image: "assets/diagrams/L02-S21.png",
        romanUrdu: "Is diagram mein left side par Alice ke upar yellow box 'Pair created from chosen plaintext' dekhein: Eve khud apni marzi ka Plaintext (white) chun kar Alice se encrypt karwati hai aur badle mein uska Ciphertext (blue) hasil kar leti hai. Phir Eve is custom-made pair ko apne 'Analyze' box mein bhej kar Bob ke liye bheje gaye doosre ciphertexts ko decrypt karti hai.",
        keyTakeaway: "CPA mein Eve passively wait nahi karti, balkay source (Alice) se apni marzi ka plaintext encrypt karwati hai."
      },
      {
        id: "diag-L02-S22",
        title: "Chosen-Ciphertext Attack (CCA) Diagram",
        slideRef: "Lecture 2, Slide 22",
        image: "assets/diagrams/L02-S22.png",
        romanUrdu: "Is diagram mein right side par Bob ke upar yellow box 'Pair created from chosen ciphertext' dekhein: yahan Eve ki access destination (Bob / decryption side) tak hai. Eve apni marzi ka Ciphertext (blue) Bob ko de kar decrypt karwati hai aur uska Plaintext (white) le leti hai, phir us pair ko 'Analyze' box mein daal kar secret key ya doosre messages todti hai. (Note: Forouzan diagram mein Eve ke center box ka output Plaintext icon ghalti se blue color mein print hua hai, halanke woh plaintext hai.)",
        keyTakeaway: "CCA mein attacker destination (Bob) ke decryption oracle ko use kar ke chosen ciphertext ka plaintext nikalwata hai."
      }
    ]
  },
  {
    lectureId: "diag-lec-03",
    lectureLabel: "Lecture 3: Substitution Techniques",
    items: [
      {
        id: "diag-L03-S06",
        title: "Additive Cipher Encryption & Decryption Flow",
        slideRef: "Lecture 3, Slide 6",
        image: "assets/diagrams/L03-S06.png",
        romanUrdu: "Left side par Alice Plaintext integer P (00 se 25) aur secret key k (1 se 25) ko Encryption box mein dalti hai jahan C = (P + k) mod 26 calculate hota hai aur Ciphertext C insecure channel se Bob tak jata hai. Right side par Bob usi key k ke sath Decryption box mein P = (C - k) mod 26 chala kar wapas original Plaintext P hasil kar leta hai.",
        keyTakeaway: "Additive cipher mein encryption addition (+k mod 26) aur decryption subtraction (-k mod 26) hai."
      },
      {
        id: "diag-L03-S13",
        title: "Multiplicative Cipher Encryption & Decryption Flow",
        slideRef: "Lecture 3, Slide 13",
        image: "assets/diagrams/L03-S13.png",
        romanUrdu: "Left side par Alice Plaintext P ko key k se multiply kar ke C = (P x k) mod 26 banati hai aur Bob ko bhejti hai. Right side par Bob decryption ke liye direct k nahi balkay uska modular multiplicative inverse k^-1 mod 26 use karta hai. Ehtiyat karein: is original slide ke Bob box mein typo hai jahan 'C = (P x k^-1) mod 26' likha hai; sahi formula P = (C x k^-1) mod 26 hai kyunke input C aur output P hai!",
        keyTakeaway: "Decryption ke liye k^-1 mod 26 zaroori hai (sirf gcd(k, 26) = 1 wali 12 keys valid hain). Slide 13 ke C/P swap typo se bachein."
      },
      {
        id: "diag-L03-S39",
        title: "Vernam Cipher Bit-Stream XOR Architecture",
        slideRef: "Lecture 3, Slide 39",
        image: "assets/diagrams/L03-S39.png",
        romanUrdu: "Is diagram ke do symmetrical hisse hain: Left side (Encryption) mein 'Key stream generator' random/long cryptographic bit stream k_i banata hai jo Plaintext bit p_i ke sath XOR circle (+) mein combine ho kar Ciphertext bit c_i = p_i XOR k_i banata hai. Right side (Decryption) mein bilkul wahi identical key stream k_i aati hai aur Ciphertext c_i ke sath dobara XOR ho kar original Plaintext p_i = c_i XOR k_i wapas de deti hai.",
        keyTakeaway: "Vernam cipher binary bits par kaam karta hai aur XOR self-inverse hone ki wajah se encryption aur decryption dono bilkul identical hain."
      }
    ]
  },
  {
    lectureId: "diag-lec-04",
    lectureLabel: "Lecture 4: Transposition Techniques",
    items: [
      {
        id: "diag-L04-S09",
        title: "Columnar Transposition Complete Alice-to-Bob Flow",
        slideRef: "Lecture 4, Slide 9",
        image: "assets/diagrams/L04-S09.png",
        romanUrdu: "Left side (Alice) par dekhein: Plaintext 'enemyattackstonightz' ko pehle 4x5 white table mein ROW-BY-ROW likha gaya. Phir beech mein yellow Key box (3, 1, 4, 5, 2) ko downward follow karte hue columns reorder huye: source Column 3 destination ka Column 1 ban gaya (E, T, T, H), Column 1 bana Column 2, waghera, jis se light-blue table bana. Aakhir mein light-blue table ko COLUMN-BY-COLUMN read kar ke ciphertext 'ETTHEAKIMAOTYCNZNTSG' Bob ko bheja gaya. Right side (Bob) par bilkul ulta chalta hai: ciphertext column-by-column likho, yellow key ko upward follow kar ke columns wapas apni asli jagah lao, aur white table ko row-by-row read kar lo!",
        keyTakeaway: "Alice: Write Row -> Permute Cols (Downward) -> Read Col. Bob: Write Col -> Inverse Permute (Upward) -> Read Row."
      },
      {
        id: "diag-L04-S10",
        title: "Columnar Encryption Key vs. Decryption Key",
        slideRef: "Lecture 4, Slide 10",
        image: "assets/diagrams/L04-S10.png",
        romanUrdu: "Yeh diagram dikhata hai ke ek hi yellow permutation wiring ko do alag keys ke taur par kaise likhte hain. Upar se neeche (Encryption arrow) dekhein: destination 1 par line 3 se aa rahi hai, 2 par 1 se, 3 par 4 se, 4 par 5 se, aur 5 par 2 se -> is liye Encryption key = (3 1 4 5 2). Ab neeche se upar (Decryption arrow) dekhein: upar 1 par line neeche 2 se ja rahi hai, 2 par 5 se, 3 par 1 se, 4 par 3 se, aur 5 par 4 se -> is liye Decryption key = (2 5 1 3 4).",
        keyTakeaway: "EncKey (3 1 4 5 2) ka inverse DecKey (2 5 1 3 4) hota hai; har position par DecKey[EncKey[i]] = i."
      },
      {
        id: "diag-L04-S11",
        title: "Deriving DecKey from EncKey (Manual Process & Algorithm)",
        slideRef: "Lecture 4, Slide 11",
        image: "assets/diagrams/L04-S11.png",
        romanUrdu: "Left box (a. Manual process) mein EncKey (2 6 3 1 4 7 5) se DecKey nikalne ke 3 steps dikhaye gaye hain: (1) Add index: EncKey ke neeche 1 se 7 likh do; (2) Swap: upar aur neeche wali rows ki jagah badal do; (3) Sort: vertical pairs ko neeche wali row (1..7) ke ascending order mein sort kar do, toh upar wali orange row (4 1 3 5 7 2 6) hi aapki DecKey ban jati hai! Right yellow box (b. Algorithm) mein wahi cheez while-loop pseudocode mein likhi hai: DecKey[EncKey[index]] <- index.",
        keyTakeaway: "3-step shortcut 'Add index -> Swap -> Sort' exam mein 15 seconds mein bina ghalti DecKey de deta hai."
      },
      {
        id: "diag-L04-S12",
        title: "Double Transposition Cipher Two-Pass Pipeline",
        slideRef: "Lecture 4, Slide 12",
        image: "assets/diagrams/L04-S12.png",
        romanUrdu: "Left side (Alice) par dekhein ke poora Columnar Transposition do dafa lagaya gaya hai. Pehle pass (Write row-by-row -> Permute columns -> Read column-by-column) se Plaintext badal kar 'Middle-text' (ettheakimaotycnzntsg) banta hai. Phir us Middle-text par dobara wahi 3 steps chalte hain aur final Ciphertext banta hai. Right side (Bob) par pehle reverse pass se Middle-text wapas aata hai aur doosre reverse pass se original Plaintext recover hota hai. (Note: original slide ke final ciphertext mein 17th character 'Y' typo hai; mathematically exact character 'T' hai -> TIYTEAOZHMCSEANGTKTN.)",
        keyTakeaway: "Double Transposition = do successive columnar passes connected via 'Middle-text'."
      }
    ]
  },
  {
    lectureId: "diag-lec-05",
    lectureLabel: "Lecture 5: Mathematics of Cryptography",
    items: [
      {
        id: "diag-L05-S09",
        title: "Common Divisors Venn Diagram (140 and 12)",
        slideRef: "Lecture 5, Slide 9",
        image: "assets/diagrams/L05-S09.png",
        romanUrdu: "Left oval mein 140 ke saare positive divisors likhe hain aur right oval mein 12 ke saare positive divisors (1, 2, 3, 4, 6, 12). Darmiyan mein shaded intersection woh numbers dikhata hai jo dono ko divide karte hain: {1, 2, 4}. In common divisors mein sab se bara number 4 hai, jisay Greatest Common Divisor yaani gcd(140, 12) = 4 kehte hain.",
        keyTakeaway: "GCD = common divisors ke intersection set ka sab se bara element."
      },
      {
        id: "diag-L05-S11",
        title: "Euclidean Algorithm Iterative Shift Process",
        slideRef: "Lecture 5, Slide 11",
        image: "assets/diagrams/L05-S11.png",
        romanUrdu: "Yeh diagram batata hai ke Euclidean Algorithm loop mein kaise shift karta hai. Start mein r1 = a aur r2 = b rakhte hain aur remainder r = r1 mod r2 nikalte hain. Red diagonal arrows dikhate hain ke agli row mein purana r2 shift ho kar naya r1 ban jata hai, aur purana remainder r shift ho kar naya r2 ban jata hai. Yeh process tab tak chalta hai jab tak remainder 0 na aa jaye; aakhri blue box [r1 | 0] mein jo r1 bachta hai wahi gcd(a, b) hota hai.",
        keyTakeaway: "Har iteration mein (r1, r2) <- (r2, r); jab r2 = 0 ho jaye toh gcd(a, b) = r1."
      },
      {
        id: "diag-L05-S16",
        title: "Extended Euclidean Algorithm 3-Column Shift Diagram",
        slideRef: "Lecture 5, Slide 16",
        image: "assets/diagrams/L05-S16.png",
        romanUrdu: "Is diagram mein Euclidean Algorithm ke sath do extra parallel columns (s aur t) chal rahe hain jo Bezout identity s*a + t*b = gcd(a, b) ke coefficients track karte hain. Left block r ko (a, b) se shuru karta hai, middle block s ko (1, 0) se, aur right block t ko (0, 1) se. Har step par teeno columns mein ek hi update rule (x = x1 - q * x2) aur wahi diagonal left shift chalta hai. Jab left green box mein r2 = 0 ho, toh r1 = gcd, s1 = s, aur t1 = t final answers hote hain.",
        keyTakeaway: "Initialization yaad rakhein: r=(a, b), s=(1, 0), t=(0, 1); final answer hamesha Column 1 (r1, s1, t1) mein hota hai."
      },
      {
        id: "diag-L05-S22",
        title: "Division Relation vs. Modulo Binary Operator",
        slideRef: "Lecture 5, Slide 22",
        image: "assets/diagrams/L05-S22.png",
        romanUrdu: "Left diagram ('Relation') mein integer division a = q * n + r ke do inputs (a aur positive n) aur DO outputs (quotient q aur non-negative remainder r) hain. Right diagram ('Operator') mein hum quotient q ko phenk dete hain aur sirf non-negative remainder r rakhte hain; yahi 'mod' binary operator hai (a mod n = r) jo cryptography mein modular arithmetic ki buniyad hai.",
        keyTakeaway: "Division relation q aur r dono deta hai; mod operator sirf non-negative residue r (0 <= r < n) return karta hai."
      },
      {
        id: "diag-L05-S29",
        title: "Modular Arithmetic Properties: Original vs. Pre-Reduced Pipeline",
        slideRef: "Lecture 5, Slide 29",
        image: "assets/diagrams/L05-S29.png",
        romanUrdu: "Left box (a. Original process) mein do bohot bare numbers a aur b ko pehle add/subtract/multiply kiya jata hai aur phir aakhir mein mod n liya jata hai (is se computer mein integer overflow ho sakta hai). Right box (b. Applying properties) mein pehle a aur b dono ka alag-alag mod n le kar unhein chota kar liya jata hai, phir operation (+, -, x) lagta hai, aur phir aakhir mein ek aur mod n lagta hai. Dono pipelines ka final result Z_n mein 100% barabar hota hai.",
        keyTakeaway: "Operands ko operation se pehle mod n kar lene se bare RSA aur Diffie-Hellman numbers bina overflow ke calculate ho jate hain."
      },
      {
        id: "diag-L05-S36",
        title: "Congruence Many-to-One Mapping Diagram (mod 10)",
        slideRef: "Lecture 5, Slide 36",
        image: "assets/diagrams/L05-S36.png",
        romanUrdu: "Upar infinite set of integers Z ki bar hai jismein -8, 2, 12, aur 22 sab alag-alag numbers hain. Jab yeh chaaron numbers 'mod 10' boxes se guzarte hain toh sab ke arrows mil kar neeche Z_10 ke ek hi element '2' par converge ho jate hain! Is se yeh saaf nazar aata hai ke congruence many-to-one relation hai: -8 ≡ 2 ≡ 12 ≡ 22 (mod 10).",
        keyTakeaway: "Infinite integers Z mein ek hi remainder dene wale saare numbers mod n mein congruent hote hain."
      },
      {
        id: "diag-L05-S43",
        title: "EEA 2-Panel Multiplicative Inverse Process",
        slideRef: "Lecture 5, Slide 43",
        image: "assets/diagrams/L05-S43.png",
        romanUrdu: "Jab humein sirf b^-1 mod n (multiplicative inverse) nikalna ho, toh s column ki zaroorat nahi rehti. Is liye diagram mein sirf 2 panels hain: Left panel mein r1 = n (modulus) aur r2 = b (number to invert) rakhte hain; Right panel mein t1 = 0 aur t2 = 1 rakhte hain. Loop ke aakhir mein agar r1 = 1 aaye toh t1 (mod n mein adjust kar ke) hi b ka multiplicative inverse hota hai!",
        keyTakeaway: "Inverse nikalte waqt hamesha modulus n ko r1 mein aur key b ko r2 mein rakhein, aur s column skip kar dein."
      }
    ]
  }
];


// Diagrams Part 2: Lectures 6 to 12 (34 Diagrams)
const DIAGRAMS_PART_2 = [
  {
    lectureId: "diag-lec-06",
    lectureLabel: "Lecture 6: Data Encryption Standard (S-DES, DES & Multiple DES)",
    items: [
      {
        id: "diag-L06-S08",
        title: "Simplified DES (S-DES) Overall Scheme",
        slideRef: "Lecture 6, Slide 8",
        image: "assets/diagrams/L06-S08.png",
        romanUrdu: "Is diagram ke teen vertical columns hain. Center column Key Generation hai: 10-bit key P10 aur Shift se guzar kar P8 ke zariye K1 banati hai, aur dobara Shift + P8 se K2 banati hai. Left column (ENCRYPTION, top-to-bottom) mein 8-bit plaintext par IP, phir f_K (K1 ke sath), phir SW, phir f_K (K2 ke sath), aur aakhir mein IP^-1 lag kar 8-bit ciphertext banta hai. Right column (DECRYPTION, bottom-to-top) mein ghaur karein: 8-bit ciphertext par pehle IP hi lagta hai, phir f_K (K2 pehle!), phir SW, phir f_K (K1 baad mein!), aur aakhir mein IP^-1 lag kar original plaintext milta hai.",
        keyTakeaway: "Encryption aur Decryption dono mein IP pehle aur IP^-1 aakhir mein lagta hai; sirf K1 aur K2 ka order ulat jata hai."
      },
      {
        id: "diag-L06-S09",
        title: "S-DES Key Generation Pipeline",
        slideRef: "Lecture 6, Slide 9",
        image: "assets/diagrams/L06-S09.png",
        romanUrdu: "Upar se 10-bit master key aati hai aur P10 permutation box se guzarti hai. Phir woh do 5-bit halves (left 5 bits, right 5 bits) mein split ho jati hai aur dono halves par alag-alag 1-bit circular left shift (LS-1) lagta hai. LS-1 ke baad dono 5-bit halves ka ek rasta P8 compression trapezoid mein ja kar 8-bit subkey K1 bana deta hai, jabke doosra rasta neeche LS-2 (2-bit circular left shift) mein jata hai aur phir P8 se guzar kar 8-bit subkey K2 banata hai.",
        keyTakeaway: "LS-2 hamesha LS-1 ke output par lagta hai (total 1 + 2 = 3 bits shift from P10)."
      },
      {
        id: "diag-L06-S15",
        title: "S-DES Complete Internal Round Architecture (Round 1 + SW + Round 2)",
        slideRef: "Lecture 6, Slide 15",
        image: "assets/diagrams/L06-S15.png",
        romanUrdu: "Yeh S-DES ka poora microscopic circuit hai (left panel = Round 1 + SW, right panel = Round 2 + IP^-1). 8-bit plaintext IP se guzar kar left 4 bits (L) aur right 4 bits (R) mein split hota hai. R seedha neeche SW ke right side par bhi jata hai (unchanged!) aur sath hi inner F box mein ghusta hai: wahan E/P usay 4 se 8 bits banata hai, K1 ke sath XOR hota hai, left 4 bits S0 (2 bits out) aur right 4 bits S1 (2 bits out) mein jate hain, aur P4 un 4 bits ko permute karta hai. P4 ka output left 4-bit branch L ke sath XOR hota hai. Phir SW dono halves ko cross kar deta hai, aur right panel mein bilkul wahi F function K2 ke sath chal kar IP^-1 se 8-bit ciphertext deta hai!",
        keyTakeaway: "f_K sirf LEFT 4 bits ko badalta hai aur RIGHT 4 bits ko untouched rakh kar aage SW mein bhejta hai."
      },
      {
        id: "diag-L06-S26",
        title: "Full DES High-Level Black-Box Encryption & Decryption",
        slideRef: "Lecture 6, Slide 26",
        image: "assets/diagrams/L06-S26.png",
        romanUrdu: "Yeh full DES ka high-level view hai: Left par 64-bit plaintext DES cipher mein jata hai aur 64-bit ciphertext nikalta hai. Right par 64-bit ciphertext DES reverse cipher mein neeche se upar jata hai aur wapas 64-bit plaintext milta hai. Center mein red double-headed arrow dikhata hai ke dono sides bilkul ek hi shared 56-bit secret key use karti hain.",
        keyTakeaway: "Full DES parameters: 64-bit block size, 56-bit effective key size, symmetric."
      },
      {
        id: "diag-L06-S29",
        title: "Full DES General Structure (16 Rounds & Key Schedule)",
        slideRef: "Lecture 6, Slide 29 (Auto-Rotated Upright)",
        image: "assets/diagrams/L06-S29.png",
        romanUrdu: "Is diagram ke do parallel paths hain. Left column Data Path hai: 64-bit plaintext Initial Permutation (IP) se guzar kar lagataar 16 rounds (Round 1 se Round 16) se pass hota hai, phir 32-bit Swap aur Inverse Initial Permutation (IP^-1) ke baad 64-bit ciphertext banta hai. Right column Key Schedule hai: 64-bit key Permuted Choice 1 (PC-1) se guzar kar 56 bits ban jati hai (8 parity bits drop). Har round mein Left circular shift ke baad Permuted Choice 2 (PC-2) 56 bits se 48-bit round subkey (K1 se K16) nikal kar left side ke corresponding round mein feed karti hai.",
        keyTakeaway: "Bit widths pakki yaad rakhein: 64-bit key -> PC-1 -> 56 bits -> Left shift -> PC-2 -> 48-bit subkeys K1..K16."
      },
      {
        id: "diag-L06-S40",
        title: "Double-DES Encryption & Decryption (with Middle Text M)",
        slideRef: "Lecture 6, Slide 40",
        image: "assets/diagrams/L06-S40.png",
        romanUrdu: "Left box (Encryption) mein 64-bit plaintext P pehle DES cipher (key k1) se guzar kar black box '64-bit middle text M' banata hai, phir doosre DES cipher (key k2) se guzar kar ciphertext C banta hai. Right box (Decryption) mein C pehle k2 se decrypt ho kar wahi Middle text M banata hai, aur phir k1 se decrypt ho kar P wapas deta hai. Yahi black Middle text M woh kamzori hai jise Meet-in-the-Middle attack dono sides se match kar ke Double-DES ko 2^57 mein tod deta hai!",
        keyTakeaway: "Double-DES mein beech wala Middle text M = E_k1(P) = D_k2(C) Meet-in-the-Middle attack ka target banta hai."
      },
      {
        id: "diag-L06-S42",
        title: "Two-Key Triple-DES (EDE Mode) Architecture",
        slideRef: "Lecture 6, Slide 42",
        image: "assets/diagrams/L06-S42.png",
        romanUrdu: "Left side (Encryption) par teen stages lagti hain: Stage 1 = DES cipher with k1 (Encrypt), Stage 2 = DES reverse cipher with k2 (Decrypt - yellow box!), Stage 3 = DES cipher with k1 (Encrypt). Isay E-D-E mode kehte hain. Right side (Decryption) mein ulta order chalta hai: D(k1) -> E(k2) -> D(k1). Middle stage mein decryption rakhne ka khaas faida yeh hai ke agar k1 = k2 rakh dein toh pehli do stages cancel ho jati hain aur yeh single DES ke sath backward-compatible ban jata hai!",
        keyTakeaway: "2-Key 3DES = E_k1(D_k2(E_k1(P))); sirf do keys (112 bits) use hoti hain aur k1 = k2 par single DES ban jata hai."
      }
    ]
  },
  {
    lectureId: "diag-lec-07",
    lectureLabel: "Lecture 7: Advanced Encryption Standard (AES)",
    items: [
      {
        id: "diag-L07-S04",
        title: "AES Overall Structure & Key Size to Round Mapping",
        slideRef: "Lecture 7, Slide 4",
        image: "assets/diagrams/L07-S04.png",
        romanUrdu: "Left side par 128-bit plaintext AES box mein enter hota hai: sab se pehle 'Pre-round transformation' (K0 ke sath) chalti hai, phir Round 1, Round 2, ..., aur aakhri 'Round Nr (slightly different)' (kyunke last round mein MixColumns nahi hota) ke baad 128-bit ciphertext nikalta hai. Yellow vertical bar 'Key expansion' hai jo 128, 192, ya 256-bit Cipher key le kar har round ke liye 128-bit round keys (K0 se K_Nr) generate karti hai. Right table rounds batata hai: 128-bit -> 10 rounds, 192-bit -> 12 rounds, 256-bit -> 14 rounds.",
        keyTakeaway: "AES mein Nr + 1 round keys banti hain (K0 se K_Nr), aur har round key hamesha 128 bits ki hoti hai."
      },
      {
        id: "diag-L07-S05",
        title: "AES General Structure (16-Byte State Pipeline)",
        slideRef: "Lecture 7, Slide 5 (Auto-Rotated Upright)",
        image: "assets/diagrams/L07-S05.png",
        romanUrdu: "Yeh Stallings ka detailed byte-level AES flow hai. Top-left par 16-byte plaintext (128 bits) ek 4x4 Input state matrix mein copy hota hai, phir Initial transformation (Round 0 key ke sath) hoti hai. Uske baad Round 1 se Round N-1 tak har round mein 4 transformations lagti hain aur har round ke baad naya 16-byte output state banta hai. Aakhri Round N mein sirf 3 transformations lagti hain aur Final state wapas 16-byte ciphertext mein copy ho jata hai. Right side par M-byte key (16, 24, ya 32 bytes) Key expansion box se guzar kar har round ko 16-byte round key deti hai.",
        keyTakeaway: "First N - 1 rounds = 4 transformations; Final Round N = 3 transformations (MixColumns skipped)."
      },
      {
        id: "diag-L07-S07",
        title: "AES Column-Major Input, State Array, and Output Mapping",
        slideRef: "Lecture 7, Slide 7",
        image: "assets/diagrams/L07-S07.png",
        romanUrdu: "Yeh diagram AES ka sab se zaroori layout rule dikhata hai: 16 input bytes (in_0 se in_15) 4x4 matrix mein ROW-BY-ROW nahi balkay COLUMN-BY-COLUMN bhare jate hain! Dekhein pehle shaded column mein in_0, in_1, in_2, in_3 top-to-bottom hain, doosre column mein in_4..in_7, teesre mein in_8..in_11, aur chauthe mein in_12..in_15. Yeh State array s_{r,c} mein copy ho kar saare rounds se guzarta hai aur aakhir mein bilkul isi column-by-column order mein out_0..out_15 ban kar nikalta hai.",
        keyTakeaway: "AES State hamesha COLUMN-MAJOR hota hai: pehle 4 bytes Column 0 banate hain."
      },
      {
        id: "diag-L07-S12",
        title: "Structure of a Single AES Round",
        slideRef: "Lecture 7, Slide 12",
        image: "assets/diagrams/L07-S12.png",
        romanUrdu: "Ek normal AES round ke andar 4x4 State matrix 4 sequential transformations se guzarta hai: (1) SubBytes (blue: non-linear S-box substitution), (2) ShiftRows (green: rows ki circular left shift), (3) MixColumns (black: GF(2^8) column mixing), aur (4) AddRoundKey (yellow: Round key ke sath bitwise XOR). Right side par 2 ahem notes likhe hain: ek AddRoundKey Round 1 se pehle lagta hai, aur teesri transformation (MixColumns) aakhri round mein missing hoti hai.",
        keyTakeaway: "Exact AES round order yaad rakhein: SubBytes -> ShiftRows -> MixColumns -> AddRoundKey."
      },
      {
        id: "diag-L07-S17",
        title: "AES-128 Encryption vs. Direct Inverse Decryption Flow",
        slideRef: "Lecture 7, Slide 17 (Auto-Rotated Upright)",
        image: "assets/diagrams/L07-S17.png",
        romanUrdu: "Left side (a) Encryption hai (top-to-bottom) aur right side (b) Decryption hai (bottom-to-top). Center mein Expand key se 44 words (w[0,3] se w[40,43]) dono sides ko feed ho rahe hain. Ghaur karein ke AES mein Decryption encryption ki exact mirror image hai lekin algorithms identical NAHI hain: Decryption Ciphertext se shuru ho kar pehle AddRoundKey(w[40,43]) karti hai, phir Round 1 se 9 mein Inverse shift rows -> Inverse sub bytes -> Add round key -> Inverse mix cols lagati hai, aur Round 10 mein Inverse shift rows -> Inverse sub bytes -> Add round key(w[0,3]) se wapas Plaintext nikalti hai!",
        keyTakeaway: "Unlike DES (Feistel), AES encryption aur decryption algorithms identical nahi hote; decryption mein inverse functions ulte order mein lagte hain."
      },
      {
        id: "diag-L07-S22",
        title: "AES SubBytes S-Box Lookup Mechanism",
        slideRef: "Lecture 7, Slide 22",
        image: "assets/diagrams/L07-S22.png",
        romanUrdu: "Left side par input State matrix se ek byte s_{1,1} uthaya gaya hai. Us 8-bit byte ke leftmost 4 bits (x) 16x16 S-box ke ROW mein jate hain aur rightmost 4 bits (y) S-box ke COLUMN mein jate hain. Wahan jo naya byte likha hota hai (dark square), woh right side ke naye State matrix mein usi position s'_{1,1} par rakh diya jata hai. Yeh process matrix ke saare 16 bytes par independently chalta hai.",
        keyTakeaway: "SubBytes mein har byte ka pehla hex digit = Row (x) aur doosra hex digit = Column (y)."
      },
      {
        id: "diag-L07-S26",
        title: "AES ShiftRows Circular Left Shift Diagram",
        slideRef: "Lecture 7, Slide 26",
        image: "assets/diagrams/L07-S26.png",
        romanUrdu: "Left 4x4 matrix ke har row par arrows dikhate hain ke bytes kaise circularly left shift hote hain: Row 0 (s_{0,0}..s_{0,3}) bilkul change nahi hoti; Row 1 mein har byte 1 step left shift hota hai aur s_{1,0} ghoom kar right end par chala jata hai; Row 2 mein 2-byte circular left shift hota hai; aur Row 3 mein 3-byte circular left shift (jo 1-byte right shift ke barabar hai) hota hai. Is se har column ke 4 bytes chaaron alag columns mein phail jate hain.",
        keyTakeaway: "ShiftRows shifts: Row 0 = 0, Row 1 = 1, Row 2 = 2, Row 3 = 3 bytes circular LEFT."
      },
      {
        id: "diag-L07-S29",
        title: "AES AddRoundKey Column-Wise XOR Diagram",
        slideRef: "Lecture 7, Slide 29",
        image: "assets/diagrams/L07-S29.png",
        romanUrdu: "Left side par 4x4 State matrix ka ek vertical column (4 bytes: s_{0,1}..s_{3,1}) utha kar middle mein Round Key ke corresponding 32-bit word (w_{i+1}) ke sath XOR (+) kiya ja raha hai, jis se right side par naya State column (s'_{0,1}..s'_{3,1}) ban raha hai. Poore AES mein sirf yahi stage secret key ko data ke sath mix karti hai.",
        keyTakeaway: "AddRoundKey = 128-bit State XOR 128-bit Round Key (4 State columns XOR 4 key words w_i..w_{i+3})."
      },
      {
        id: "diag-L07-S34",
        title: "AES MixColumns Matrix Multiplication Diagram",
        slideRef: "Lecture 7, Slide 34",
        image: "assets/diagrams/L07-S34.png",
        romanUrdu: "Left 4x4 State matrix ke chaaron columns ek-ek kar ke upar wale transformation box mein jate hain. Box ke andar har 4-byte column ko constant 4x4 matrix [2 3 1 1; 1 2 3 1; 1 1 2 3; 3 1 1 2] se GF(2^8) finite field mein multiply kiya jata hai (note: slide ke font mein multiplication 'x' ki jagah '¥' symbol print ho gaya hai). Output par naye 4 bytes right side ke State matrix mein wahi column bhar dete hain. Is tarah har output byte apne poore column ke chaaron bytes par depend karta hai!",
        keyTakeaway: "MixColumns har column ko independently constant GF(2^8) matrix se multiply kar ke intra-column diffusion paida karta hai."
      },
      {
        id: "diag-L07-S40",
        title: "Constant Inputs vs. Variable Input for a Single AES Round",
        slideRef: "Lecture 7, Slide 40",
        image: "assets/diagrams/L07-S40.png",
        romanUrdu: "Yeh summary diagram batata hai ke ek AES round mein kya cheez fixed rehti hai aur kya change hoti hai. Left side ('Constant inputs') par S-box (SubBytes ke liye) aur MixColumns matrix hain jo duniya ke har AES implementation mein hamesha fixed rehte hain. Right side ('Variable input') par sirf Round key hai jo AddRoundKey mein aati hai aur har round mein badalti hai.",
        keyTakeaway: "S-box aur MixColumns matrix constant hain; security aur key-dependence sirf Variable Round Key se aati hai."
      },
      {
        id: "diag-L07-S43",
        title: "AES-128 Key Expansion & Function g Architecture",
        slideRef: "Lecture 7, Slide 43",
        image: "assets/diagrams/L07-S43.png",
        romanUrdu: "Left side (a. Overall algorithm) dikhati hai ke 16-byte key column-by-column 4 words (w0, w1, w2, w3) mein aati hai. Naya round key (w4..w7) banane ke liye w3 pehle circle 'g' se guzar kar w0 ke sath XOR ho kar w4 banata hai; phir w5 = w4 XOR w1, w6 = w5 XOR w2, w7 = w6 XOR w3; isi tarah w43 tak chalta hai. Right side (b. Function g) dikhati hai ke g ke andar 4 bytes [B0, B1, B2, B3] pehle 1-byte left rotate (RotWord -> [B1, B2, B3, B0]) hote hain, phir chaaron S-box (S) se guzarte hain (SubWord), aur aakhir mein leftmost byte par Round Constant RC_j (baqi 3 bytes 0) XOR ho kar w' nikalta hai!",
        keyTakeaway: "Function g = RotWord -> SubWord -> XOR [RC_j, 0, 0, 0]; sirf har 4th word (w4, w8, ..., w40) par lagta hai."
      }
    ]
  },
  {
    lectureId: "diag-lec-08",
    lectureLabel: "Lecture 8: Public-Key Cryptography and RSA",
    items: [
      {
        id: "diag-L08-S06",
        title: "Public-Key Confidentiality: Encryption with Recipient's Public Key",
        slideRef: "Lecture 8, Slide 6",
        image: "assets/diagrams/L08-S06.png",
        romanUrdu: "Is diagram mein Bob (left) Alice (right) ko confidential message bhej raha hai. Bob apni 'public key ring' (jismein Joy, Mike, Alice, Ted ki public keys hain) mein se ALICE ki public key PU_a nikalta hai aur encryption algorithm (jaise RSA) se Y = E[PU_a, X] banata hai. Transmitted ciphertext Y Alice ke paas pahunchta hai aur Alice APNI private key PR_a se X = D[PR_a, Y] decrypt kar leti hai. Kyunke PR_a sirf Alice ke paas hai, koi aur yeh message nahi parh sakta!",
        keyTakeaway: "Confidentiality = Encrypt with Receiver's PUBLIC key (PU_a), Decrypt with Receiver's PRIVATE key (PR_a)."
      },
      {
        id: "diag-L08-S10",
        title: "Public-Key Confidentiality Cryptanalyst Model",
        slideRef: "Lecture 8, Slide 10",
        image: "assets/diagrams/L08-S10.png",
        romanUrdu: "Yeh Stallings ka formal confidentiality model hai. Destination B ka 'Key Pair Source' apni private key PR_b apne decryption box ko deta hai aur public key PU_b channel ke zariye Source A ke encryption box ko bhejta hai. Neeche Cryptanalyst ke paas DO cheezein aa rahi hain: ciphertext Y = E[PU_b, X] AUR public key PU_b! Iske bawajood cryptographic strength itni honi chahiye ke cryptanalyst na plaintext X_hat nikal sake aur na B ki private key PR_b_hat.",
        keyTakeaway: "Public-key confidentiality mein attacker ko PU_b aur Y dono maloom hote hain, phir bhi PR_b aur X safe rehte hain."
      },
      {
        id: "diag-L08-S13",
        title: "Public-Key Authentication: Signing with Sender's Private Key",
        slideRef: "Lecture 8, Slide 13",
        image: "assets/diagrams/L08-S13.png",
        romanUrdu: "Yahan keys bilkul ulat gayi hain! Bob (left) message X ko APNI Private Key PR_b se encrypt (sign) karta hai: Y = E[PR_b, X]. Right side par Alice apni public key ring se BOB ki public key PU_b nikalti hai aur X = D[PU_b, Y] decrypt karti hai. Agar message sahi decrypt ho gaya toh 100% proof mil jata hai ke yeh Bob ne hi bheja hai (Digital Signature!). Lekin yaad rakhein koi bhi eavesdropper PU_b use kar ke X parh sakta hai, toh confidentiality nahi milti.",
        keyTakeaway: "Authentication = Encrypt with Sender's PRIVATE key (PR_b), Decrypt with Sender's PUBLIC key (PU_b)."
      },
      {
        id: "diag-L08-S14",
        title: "Public-Key Authentication Cryptanalyst Model",
        slideRef: "Lecture 8, Slide 14",
        image: "assets/diagrams/L08-S14.png",
        romanUrdu: "Is formal authentication model mein Key Pair Source Source A ke paas hai (PR_a apne encryption box ko aur PU_a Destination B ke decryption box ko deta hai). Cryptanalyst ke output par ghaur karein: yahan sirf PR_a_hat likha hai, X_hat NAHI likha! Kyun? Kyunke PU_a public hai aur cryptanalyst already X parh sakta hai; attacker ka asal target A ki private key PR_a chori karna hota hai takay woh A ban kar fake signatures bana sake.",
        keyTakeaway: "Authentication mode mein attacker ka target message parhna (X_hat) nahi balkay sender ki private key (PR_a_hat) forge karna hota hai."
      },
      {
        id: "diag-L08-S16",
        title: "Combined Confidentiality & Authentication (Double Public-Key Use)",
        slideRef: "Lecture 8, Slide 16",
        image: "assets/diagrams/L08-S16.png",
        romanUrdu: "Confidentiality aur Authentication dono ek sath pane ke liye Source A do encryption boxes lagata hai: pehle X ko APNI private key PR_a se sign kar ke Y banata hai, phir us Y ko Receiver B ki public key PU_b se encrypt kar ke Z = E(PU_b, E(PR_a, X)) bhejta hai. Destination B pehle APNI private key PR_b se bahar ki confidentiality layer khol kar Y nikalta hai, aur phir A ki public key PU_a se andar ka digital signature verify kar ke original X hasil karta hai!",
        keyTakeaway: "Sender: Sign (PR_a) then Encrypt (PU_b). Receiver: Decrypt (PR_b) then Verify (PU_a)."
      },
      {
        id: "diag-L08-S30",
        title: "RSA Worked Encryption & Decryption Flow (88 -> 11 -> 88)",
        slideRef: "Lecture 8, Slide 30",
        image: "assets/diagrams/L08-S30.png",
        romanUrdu: "Yeh diagram Lecture 8 ke classic RSA example (p=17, q=11, n=187, phi=160) ko visual dikhata hai. Left par plaintext M = 88 Encryption box mein jata hai jahan Public Key PU = {7, 187} lagti hai: 88^7 mod 187 = 11 (ciphertext). Right par ciphertext C = 11 Decryption box mein jata hai jahan Private Key PR = {23, 187} lagti hai: 11^23 mod 187 = 88, aur exact original plaintext wapas mil jata hai!",
        keyTakeaway: "RSA flow: Plaintext 88 --(PU={7,187})--> Ciphertext 11 --(PR={23,187})--> Plaintext 88."
      }
    ]
  },
  {
    lectureId: "diag-lec-09",
    lectureLabel: "Lecture 9: Diffie-Hellman Key Exchange",
    items: [
      {
        id: "diag-L09-S08",
        title: "Diffie-Hellman Key Exchange Protocol Sequence",
        slideRef: "Lecture 9, Slide 8",
        image: "assets/diagrams/L09-S08.png",
        romanUrdu: "Top par Alice aur Bob dono publicly prime q aur primitive root alpha share karte hain. Step 1: Alice apna private key X_A < q chunti hai aur Y_A = alpha^(X_A) mod q nikalti hai; Bob apna private key X_B < q chunta hai aur Y_B = alpha^(X_B) mod q nikalta hai. Step 2 (Cross arrows): Dono apne public keys Y_A aur Y_B plaintext mein exchange karte hain. Step 3: Alice K = (Y_B)^(X_A) mod q nikalti hai aur Bob K = (Y_A)^(X_B) mod q nikalta hai. Bottom par matching silver keys dikhati hain ke dono ko identical secret key K mil gayi bina X_A ya X_B bheje!",
        keyTakeaway: "Hamesha doosre ki public key ki power mein apni private key lagayein: (Y_B)^(X_A) mod q = (Y_A)^(X_B) mod q."
      },
      {
        id: "diag-L09-S15",
        title: "Diffie-Hellman Man-in-the-Middle (MiTM) Attack Sequence",
        slideRef: "Lecture 9, Slide 15",
        image: "assets/diagrams/L09-S15.png",
        romanUrdu: "Is 3-column timeline mein left par Alice, center mein attacker Darth, aur right par Bob hai. Alice apna Y_A Bob ko bhejti hai lekin Darth usay beech mein rok leta hai! Darth apni DO private keys (X_D1, X_D2) aur DO public keys (Y_D1, Y_D2) banata hai: woh Alice ko Y_D2 bhej deta hai (Bob ban kar) aur Bob ko Y_D1 bhej deta hai (Alice ban kar). Bob ka Y_B bhi Darth rok leta hai. Natija: Alice aur Darth mil kar secret key K2 = (Y_D2)^(X_A) = (Y_A)^(X_D2) mod q bana lete hain, aur Bob aur Darth mil kar alag key K1 = (Y_D1)^(X_B) = (Y_B)^(X_D1) mod q bana lete hain! Ab Darth har message K2 se khol kar parh/badal kar K1 se Bob ko bhejta rehta hai.",
        keyTakeaway: "Basic DH authenticate nahi karta is liye Darth 2 alag keys (K2 Alice ke sath, K1 Bob ke sath) bana leta hai. Hal: Digital Signatures & Certificates."
      }
    ]
  },
  {
    lectureId: "diag-lec-10",
    lectureLabel: "Lecture 10 & 12: Cryptographic & Simple Hash Functions",
    items: [
      {
        id: "diag-L10-S03",
        title: "Cryptographic Hash Variable-to-Fixed Compression",
        slideRef: "Lecture 10, Slide 3",
        image: "assets/diagrams/L10-S03.png",
        romanUrdu: "Upar variable-length message M (kitni bhi lambai ka ho) dikhaya gaya hai jiske aakhir mein 'P, L' (padding aur original message length field) jod kar usay fixed block size (jaise 1024 bits) ka multiple banaya jata hai. Phir poora padded data meat-grinder icon 'H' (hash function) mein jata hai aur left side par ek chota, fixed-size 'Hash value h' nikalta hai. Meat-grinder yeh samjhata hai ke yeh process one-way hai; aap h se wapas M reconstruct nahi kar sakte!",
        keyTakeaway: "Input = Variable-length M + (P, L padding/length); Output = Fixed-size irreversible hash value h = H(M)."
      },
      {
        id: "diag-L10-S08",
        title: "Unprotected Hash Function Data Integrity Check",
        slideRef: "Lecture 10, Slide 8",
        image: "assets/diagrams/L10-S08.png",
        romanUrdu: "Left box mein Alice apna data leti hai, hash function H chala kar H(data) nikalti hai, aur data ke sath hash jod kar Bob ko bhejti hai. Right box mein Bob received data' par wahi hash function H dobara chalata hai aur apne naye calculated hash ko incoming hash ke sath 'COMPARE' box mein match karta hai. Agar accidental error ki wajah se data badla ho toh comparison fail ho kar tampering pakar leta hai.",
        keyTakeaway: "Unprotected data || H(data) accidental transmission errors pakarta hai, lekin active MiTM attacker ko nahi rok sakta."
      },
      {
        id: "diag-L10-S09",
        title: "Man-in-the-Middle Attack on Unprotected Hash",
        slideRef: "Lecture 10, Slide 9",
        image: "assets/diagrams/L10-S09.png",
        romanUrdu: "Yeh diagram dikhata hai ke unprotected hash kyun fail ho jata hai! Alice data || H(data) bhejti hai. Center box mein attacker Darth usay intercept kar ke data ko apni marzi ke forged data' se badal deta hai, aur kyunke hash algorithm H sab ko pata hota hai, Darth khud H(data') compute kar ke Bob ko data' || H(data') bhej deta hai. Bob H(data') calculate kar ke Darth ke bheje hue H(data') se compare karta hai; dono match ho jate hain aur Bob dhoka kha jata hai!",
        keyTakeaway: "Isi MiTM attack ko rokne ke liye hash value ko secret key K ya shared secret S se protect karna zaroori hai (Usages I-IV)."
      },
      {
        id: "diag-L10-S11",
        title: "Message Authentication Usage-I: E(K, [M || H(M)])",
        slideRef: "Lecture 10, Slide 11",
        image: "assets/diagrams/L10-S11.png",
        romanUrdu: "Source A par message M ka hash H(M) nikal kar concatenation (||) se M || H(M) banaya jata hai, aur phir poora combined block shared secret key K se symmetrically encrypt (E) ho kar bheja jata hai. Destination B pehle key K se decrypt (D) kar ke M aur H(M) alag karta hai, phir M par dobara H chala kar decrypted H(M) se Compare karta hai. Is se Confidentiality, User Authentication, aur Message Authentication TEENO mil jate hain.",
        keyTakeaway: "Usage-I = E(K, [M || H(M)]) -> Confidentiality + Authentication dono deta hai."
      },
      {
        id: "diag-L10-S13",
        title: "Message Authentication Usage-II: M || E(K, H(M))",
        slideRef: "Lecture 10, Slide 13",
        image: "assets/diagrams/L10-S13.png",
        romanUrdu: "Source A par message M ko encrypt NAHI kiya jata (woh upar wale raste se seedha plaintext mein chala jata hai). Sirf neeche wale chote se hash H(M) ko key K se encrypt (E) kar ke M ke sath concatenate kar diya jata hai. Destination B received M par H chalata hai aur encrypted hash ko key K se decrypt (D) kar ke Compare karta hai. Jab confidentiality nahi chahiye toh yeh poora message encrypt karne ka heavy processing burden bacha leta hai.",
        keyTakeaway: "Usage-II = M || E(K, H(M)) -> Authentication ONLY (No confidentiality), kam encryption overhead."
      },
      {
        id: "diag-L10-S14",
        title: "Message Authentication Usage-III: M || H(M || S)",
        slideRef: "Lecture 10, Slide 14",
        image: "assets/diagrams/L10-S14.png",
        romanUrdu: "Is diagram mein koi Encryption (E) ya Decryption (D) box hi NAHI hai! Source A aur Destination B ke paas ek shared secret value S hoti hai jo kabhi network par nahi bheji jati. Source A M ke sath S jod kar H(M || S) hash nikalta hai aur plaintext M ke sath H(M || S) bhej deta hai. Destination B received M ke sath apna S jod kar H(M || S) nikalta hai aur Compare karta hai. Kyunke attacker ke paas S nahi, woh fake hash nahi bana sakta!",
        keyTakeaway: "Usage-III = M || H(M || S) -> Zero encryption, sirf shared secret S ke zariye Authentication (No confidentiality)."
      },
      {
        id: "diag-L10-S15",
        title: "Message Authentication Usage-IV: E(K, [M || H(M || S)])",
        slideRef: "Lecture 10, Slide 15",
        image: "assets/diagrams/L10-S15.png",
        romanUrdu: "Yeh Usage-III ke upar Confidentiality ki layer charha deta hai. Source A pehle Usage-III ki tarah M || H(M || S) banata hai, aur phir us poore block ko symmetric key K se encrypt (E) kar ke bhejta hai. Destination B pehle key K se decrypt (D) kar ke M aur H(M || S) nikalta hai, phir M ke sath shared secret S jod kar H chalata hai aur Compare karta hai.",
        keyTakeaway: "Usage-IV = E(K, [M || H(M || S)]) -> Usage-III + Symmetric Encryption = Confidentiality + Authentication."
      },
      {
        id: "diag-L12-P02",
        title: "Simple Hash Function: Bit-by-Bit XOR (LRC) Block Matrix",
        slideRef: "Lecture 12 (Hash PDF Page 2 / Slide 30)",
        image: "assets/diagrams/L12-P02.png",
        romanUrdu: "Is matrix diagram mein input data ko m blocks (Block 1 se Block m) mein stack kiya gaya hai jahan har block n bits (bit 1 se bit n) chaura hai. Har vertical column (maslan bit 1 mein b_11, b_12, ..., b_1m) ke saare bits ko aapas mein XOR kar ke bottom grey row mein Hash code ka bit C_1, C_2, ..., C_n nikala jata hai. Har bit column ka output us column ka parity bit hota hai (Longitudinal Redundancy Check / LRC).",
        keyTakeaway: "Simple XOR hash har bit column ka independent parity bit C_i nikalta hai; predictable data par kamzor hone ki wajah se RXOR (1-bit circular shift) banaya gaya."
      }
    ]
  }
];


  window.CEN451_DIAGRAMS = [].concat(DIAGRAMS_PART_1, DIAGRAMS_PART_2);
})();
