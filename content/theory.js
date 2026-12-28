// Lectures 1 to 4 for CEN-451 Theory & Notes
const THEORY_PART_1 = [
  {
    id: "lec-01",
    number: "Lecture 1",
    title: "Introduction to Information Security",
    sourceFile: "1-Intro-DES-CEN451-BSE-Fall2019-08092026-081439am.pptx",
    slideCount: 35,
    overview: "Establishes the foundational vocabulary of information security, historical cyber incidents, the CIA Triad, breach impact levels, passive and active attacks, the ITU-T X.800 OSI Security Architecture, attack surfaces, defense in depth, and attack trees.",
    topics: [
      {
        id: "L1-1",
        title: "Motivation, Assets, Core Terminologies, and Real-World Incidents",
        slideRefs: "Lecture 1, Slides 2-8",
        definition: "An asset is anything of value, including digital information both at rest (stored in computers) and in transit (transmitted over networks). Security is the practice of minimizing the vulnerabilities of assets and resources, where a vulnerability is any weakness that could be exploited to violate a system or its information. Computer Security protects an automated information system to preserve confidentiality, integrity, and availability (CIA), whereas Network and Internet Security consists of measures to deter, detect, and correct security violations during information transmission.",
        romanUrdu: "Information security ki buniyad is baat par hai ke digital data ek qeemti asset hai. Data ko sirf us waqt secure karna kaafi nahi jab woh hard drive par store ho (data at rest), balkay us waqt bhi protect karna zaroori hai jab woh network par ek computer se doosre computer tak travel kar raha ho (data in transit). Vulnerability system ki koi bhi kamzori hoti hai jiska attacker faida utha sakta hai. Computer security system ke andar mojood resources ke CIA ko bachati hai, aur network security transmission ke dauran hone wali violations ko rokti (deter), pakarti (detect), aur theek (correct) karti hai.",
        analogy: "Think of cash inside a bank vault (Computer Security protecting data at rest) versus an armored van moving cash between branches (Network Security protecting data in transit). A broken lock on either the vault or the van door is a vulnerability.",
        keyPoints: [
          "Data states requiring protection: stored in computers (at rest) and transmitted across networks (in transit).",
          "Historical cyber incidents from lecture: 2019 Ukrainian military/government targeted by Luhansk People's Republic; 2018 Marriott International breach (~500 million customers); 2016 Uber breach (57 million users, 600,000 drivers); 2015 Ukraine Power Grid attack (30 substations off, ~230,000 people without power for 1 to 6 hours); 2010 Stuxnet targeting Siemens SCADA in Iran's nuclear program (~984 centrifuges destroyed).",
          "Scale statistic (KasperskyLab, 2016): 758 million malicious attacks occurred, averaging 24 attacks every second.",
          "Non-malicious availability failure: 2003 US Northeast Blackout caused by a control-room software defect (not a cyber attack), affecting 45M people in 8 US states and 10M in Canada, costing healthcare $100M in lost revenue and driving 6 hospitals bankrupt within a year.",
          "Network Security triad of actions: Deter (discourage), Detect (identify), and Correct (remediate) transmission violations."
        ],
        mechanism: {
          title: "Security Incidents Mapped to Root Cause and Impact",
          table: {
            headers: ["Year & Incident", "Cause / Vector", "Scale of Impact"],
            rows: [
              ["2019 Ukraine Gov/Military", "Hackers (Luhansk People's Republic)", "State and military infrastructure targeted"],
              ["2018 Marriott International", "Data breach", "Data of ~500 million customers stolen"],
              ["2016 Uber", "Data exposure", "57 million users and 600,000 drivers exposed"],
              ["2015 Ukraine Power Grid", "Grid cyber attack", "30 substations off; ~230,000 people offline 1-6 hours"],
              ["2010 Iran Nuclear (Stuxnet)", "Malware targeting Siemens SCADA", "~984 uranium enrichment centrifuges destroyed"],
              ["2003 US Northeast Blackout", "Control-room software defect (non-malicious)", "55M people affected; $100M healthcare loss; 6 hospitals bankrupt"]
            ]
          }
        },
        examTip: "Memorize the exact distinction between Computer Security (preserving CIA of automated systems) and Network Security (deter, detect, correct violations during transmission), and remember the 2003 US Blackout as a non-malicious availability failure.",
        commonMistakes: "Students often confuse a vulnerability (an existing weakness in a system) with a threat (a possible danger that might exploit that weakness) or cite the 2003 Northeast Blackout as a cyber attack."
      },
      {
        id: "L1-2",
        title: "Security Goals (CIA Triad), Extended Goals, and Breach Impact Levels",
        slideRefs: "Lecture 1, Slides 9-12",
        definition: "The CIA Triad defines the three fundamental security goals for data and computing services: (1) Confidentiality: maintaining authorized restrictions on information access and disclosure; (2) Integrity: guarding against improper information modification or destruction, including ensuring nonrepudiation and authenticity; (3) Availability: ensuring timely and reliable access to entities when needed. Two additional goals are Authenticity (being genuine, verifiable, and trusted regarding transmission, message, or originator) and Accountability (ensuring actions of an entity can be uniquely traced).",
        romanUrdu: "Har secure system ke teen buniyadi goals hote hain jinhein CIA Triad kehte hain. Confidentiality ka matlab hai ke information sirf authorized users access kar sakte hain; unauthorized banda data dekh ya parh na sake. Integrity ka matlab hai ke data raste mein ya storage mein unauthorized tareeqe se change ya destroy na ho, aur data authentic aur non-repudiable rahe. Availability ka matlab hai ke jab bhi authorized user ko system ya data ki zaroorat ho, woh timely aur reliably available ho. Iske ilawa do extra goals hain: Authenticity (yaqeen hona ke message ya sender asli hai) aur Accountability (har action ko uniquely uske karne wale user tak trace kiya ja sake).",
        analogy: "In a university exam portal: Confidentiality ensures only you see your marks; Integrity ensures no one alters your GPA from 3.4 to 2.1; Availability ensures the portal does not crash on result day; Authenticity proves the transcript actually came from the Controller of Examinations; Accountability logs which clerk updated a grade.",
        keyPoints: [
          "CIA Triad applies to both data and information/computing services.",
          "Notice that the lecture definition of Integrity explicitly includes nonrepudiation and authenticity.",
          "Extended Security Goals: Authenticity (verifiable genuineness of message/originator) and Accountability (unique traceability of actions, supporting audit logs and forensics).",
          "NIST FIPS 199 Breach Impact Levels (Slide 12 Pyramid): Low (limited adverse effect), Moderate (serious adverse effect), High (severe adverse effect on organizational operations, assets, or individuals).",
          "Supplementary Note: Standard NIST FIPS 199 phrases High impact as 'severe or catastrophic adverse effect'."
        ],
        mechanism: {
          title: "Breach Impact Hierarchy (Low to High)",
          steps: [
            "Low Impact: Loss of confidentiality, integrity, or availability causes a limited adverse effect on operations, assets, or individuals.",
            "Moderate Impact: Loss causes a serious adverse effect (significant operational degradation or financial damage).",
            "High Impact: Loss causes a severe adverse effect (major damage to assets, critical operations, or human safety)."
          ]
        },
        examTip: "Write exact textbook phrasing for Confidentiality, Integrity, and Availability, and always mention Authenticity and Accountability if asked for the five security goals.",
        commonMistakes: "Do not define Availability simply as 'the system is online'; emphasize 'timely and reliable access to authorized entities when needed'."
      },
      {
        id: "L1-3",
        title: "Threats, Passive Attacks, and Active Attacks",
        slideRefs: "Lecture 1, Slides 13-20",
        definition: "A threat is a possible danger that might exploit a vulnerability, resulting in a security breach and harm. A security attack is a deliberate assault on system security derived from an intelligent threat to evade security services and violate security policy. A passive attack attempts to learn or make use of information from the system without affecting system resources (Release of Message Contents and Traffic Analysis). An active attack attempts to alter system resources or affect their operation by modifying a data stream or creating a false stream (Masquerade/Spoofing, Replay, Modification, and Denial of Service).",
        romanUrdu: "Passive attack mein attacker chup chaap communication ko sunta ya dekhta hai (tapping, snooping, eavesdropping) lekin data ko bilkul change nahi karta. Is wajah se sender aur receiver ko pata hi nahi chalta ke koi unka traffic dekh raha hai, isi liye passive attacks ko detect karna bohot mushkil hota hai aur hamara focus detection ke bajaye prevention (encryption) par hota hai. Iske baraks active attack mein attacker data ko modify karta hai, dobara bhejta hai (replay), kisi aur ka roop dharta hai (masquerade/spoofing), ya service hi band kar deta hai (DoS). Active attacks ko 100% prevent karna mushkil hai kyunke physical, software aur network vulnerabilities bohot zyada hoti hain, is liye in par focus detection aur recovery par hota hai.",
        analogy: "Passive attack is like a wiretapper silently listening to a phone call or noting how often two people call each other (traffic analysis). Active attack is like someone cutting the phone line (DoS), mimicking your boss's voice (Masquerade), recording 'Approve payment' and replaying it tomorrow (Replay), or altering the amount spoken (Modification).",
        keyPoints: [
          "Passive Attack subtypes: (1) Release of message contents (reading sensitive email/files), (2) Traffic analysis (observing message frequency, length, and communication patterns even when messages are encrypted).",
          "Passive Attack defense strategy: Emphasis on PREVENTION (via encryption) rather than detection, because data is unaltered and traffic flows normally.",
          "Active Attack subtypes: (1) Masquerade / Spoofing (impersonating another entity), (2) Replay (passive capture followed by unauthorized retransmission), (3) Modification (altering, delaying, or reordering legitimate messages), (4) Denial of Service / DoS (slowing down or completely interrupting normal system use).",
          "Active Attack defense strategy: Emphasis on DETECTION and RECOVERY (and deterrence via detection), because absolute prevention is infeasible across all physical, software, and network vulnerabilities.",
          "Slide 19 Path-Based Mapping (Bob -> Cloud -> Alice, with Darth above; Path 1 = Bob to Darth, Path 2 = Darth to Alice, Path 3 = direct Bob to Alice): Masquerade uses Path 2; Modification uses Paths 1 and 2; Replay uses Paths 1, 2, and 3; DoS targets Path 3.",
          "Source Discrepancy Note (Slide 19): Slide 19 leaves the Replay caption unedited on the diagram and labels DoS as 'path 3 is active', meaning the direct legitimate communication path 3 is the target being disrupted."
        ],
        mechanism: {
          title: "Active Attack Communication Path Mapping (Lecture 1, Slide 19)",
          table: {
            headers: ["Active Attack", "Active / Involved Paths", "What Attacker (Darth) Does"],
            rows: [
              ["Masquerade (Spoofing)", "Path 2", "Darth fabricates a message pretending to be Bob and sends it directly to Alice."],
              ["Modification", "Paths 1 and 2", "Darth intercepts Bob's message (Path 1), alters/delays/reorders it, and forwards the modified message to Alice (Path 2)."],
              ["Replay", "Paths 1, 2, and 3", "Bob's legitimate message reaches Alice (Path 3), Darth passively captures a copy (Path 1), and later retransmits it to Alice (Path 2)."],
              ["Denial of Service (DoS)", "Path 3 (disrupted)", "Darth floods or blocks the legitimate communication link/service between Bob and Alice."]
            ]
          }
        },
        examTip: "A classic short question asks WHY passive attacks focus on prevention while active attacks focus on detection and recovery. Always cite 'no alteration of data' for passive and 'wide variety of physical, software, and network vulnerabilities' for active.",
        commonMistakes: "Do not classify Traffic Analysis as an active attack just because it works on encrypted traffic; it observes without modifying, so it is strictly passive.",
        checkpoint: {
          question: "If an attacker intercepts a legitimate bank transfer message, changes '$100' to '$10,000', and forwards it, which paths (1, 2, 3) are involved and which CIA goal is violated?",
          answer: "This is a Modification attack (Active). Paths 1 and 2 are active (capture from sender, forward altered message to receiver). It violates Data Integrity."
        }
      },
      {
        id: "L1-4",
        title: "Taxonomy of Attacks on the CIA Triad",
        slideRefs: "Lecture 1, Slides 21-22",
        definition: "Attacks map directly to the CIA security goals they threaten: Snooping (Release of Message Contents) and Traffic Analysis are passive attacks threatening Confidentiality; Modification, Masquerading, and Replaying are active attacks threatening Integrity; Denial of Service (DoS) is an active attack threatening Availability.",
        romanUrdu: "Lectures mein Forouzan taxonomy ke zariye har attack ko directly CIA Triad ke sath map kiya gaya hai. Confidentiality ko sirf do passive attacks khatra pahunchate hain: Snooping aur Traffic Analysis. Integrity ko teen active attacks target karte hain: Modification, Masquerading, aur Replaying. Aur Availability ko Denial of Service (DoS) target karta hai. Exam mein yeh 6-row summary table aksar direct MCQs ya matching questions mein aati hai.",
        analogy: "Think of a hospital chart: peeking at a patient's diagnosis breaks Confidentiality (Snooping); forging a doctor's signature or altering dosage breaks Integrity (Masquerading/Modification); locking the filing room so nurses cannot access charts breaks Availability (DoS).",
        keyPoints: [
          "Terminology Note: Slides 15-18 use Stallings terms ('Release of message contents', 'Masquerade', 'Replay'), whereas Slides 21-22 use Forouzan terms ('Snooping', 'Masquerading', 'Replaying'). Both refer to the exact same concepts.",
          "Confidentiality threats (Passive): Snooping, Traffic Analysis.",
          "Integrity threats (Active): Modification, Masquerading, Replaying.",
          "Availability threats (Active): Denial of Service (DoS)."
        ],
        mechanism: {
          title: "Complete CIA Attack Mapping Table (Lecture 1, Slide 22)",
          table: {
            headers: ["Attack Name", "Category", "CIA Goal Threatened"],
            rows: [
              ["Snooping (Release of message contents)", "Passive", "Confidentiality"],
              ["Traffic analysis", "Passive", "Confidentiality"],
              ["Modification", "Active", "Integrity"],
              ["Masquerading (Spoofing)", "Active", "Integrity"],
              ["Replaying", "Active", "Integrity"],
              ["Denial of service (DoS)", "Active", "Availability"]
            ]
          }
        },
        examTip: "Memorize the exact 2-3-1 grouping: 2 Passive -> Confidentiality, 3 Active -> Integrity, 1 Active -> Availability.",
        commonMistakes: "Students sometimes place Masquerading under Confidentiality instead of Integrity; in the course taxonomy (Slide 21-22), Masquerading threatens Integrity."
      },
      {
        id: "L1-5",
        title: "OSI Security Architecture (ITU-T X.800): Services and Mechanisms",
        slideRefs: "Lecture 1, Slides 23-26",
        definition: "The ITU-T X.800 OSI Security Architecture is an international standard used to organize security tasks and guide vendors in building interoperable security services and mechanisms. Security Services enforce security policies and are grouped by X.800 into five core categories: Authentication, Access Control, Data Confidentiality, Data Integrity, and Non-repudiation. Security Mechanisms implement those services and are divided into Specific Security Mechanisms (implemented in a particular protocol layer) and Pervasive Security Mechanisms (not specific to any single protocol layer or security service).",
        romanUrdu: "Security ko systematic tareeqe se design karne ke liye ITU-T X.800 (OSI Security Architecture) ek international standard hai. Is mein teen cheezein link hoti hain: Security Policy (kya protect karna hai), Security Services (policy ko enforce karne wale 5 high-level functions), aur Security Mechanisms (technical tools jo in services ko implement karte hain). X.800 ki paanch main services hain: Authentication, Access Control, Data Confidentiality, Data Integrity, aur Non-repudiation. Non-repudiation khaas tor par exam mein poochha jata hai: iska matlab hai ke na sender bhej kar mukar sakta hai (Proof of Origin) aur na receiver receive kar ke mukar sakta hai (Proof of Delivery).",
        analogy: "A signed registered courier receipt provides Non-repudiation: the sender's signature on the dispatch slip proves they sent the parcel (Proof of Origin), and the recipient's signature upon delivery proves they received it (Proof of Delivery).",
        keyPoints: [
          "Two purposes of X.800: (1) organizing the tasks of providing security systematically, and (2) serving as an international standard so vendors align product features to standard services and mechanisms.",
          "Five X.800 Security Service categories: Authentication, Access Control, Data Confidentiality, Data Integrity, Non-repudiation.",
          "Non-repudiation prevents either sender or receiver from denying a transmitted message: (a) Receiver can prove alleged sender actually sent it (Origin), (b) Sender can prove alleged receiver actually received it (Delivery).",
          "Specific Security Mechanisms: implemented inside a specific protocol layer (e.g., encipherment, digital signatures, traffic padding, routing control).",
          "Pervasive Security Mechanisms: not tied to any single protocol layer or service (e.g., trusted functionality, security labels, event detection, audit trails, security recovery)."
        ],
        mechanism: {
          title: "Policy to Service to Mechanism Relationship",
          steps: [
            "Step 1 (Security Policy): Organization defines rules stating what assets must be protected and who has access.",
            "Step 2 (Security Services): X.800 services (Authentication, Access Control, Confidentiality, Integrity, Non-repudiation) apply those policies.",
            "Step 3 (Security Mechanisms): Specific (protocol-layer) and Pervasive (cross-layer) technical mechanisms implement the services."
          ]
        },
        examTip: "Always state BOTH halves of Non-repudiation: preventing the sender from denying transmission AND preventing the receiver from denying receipt.",
        commonMistakes: "Do not confuse Security Services (what protection is provided, e.g., Data Confidentiality) with Security Mechanisms (how it is implemented, e.g., AES encryption)."
      },
      {
        id: "L1-6",
        title: "Attack Surfaces and Defense in Depth (Layering)",
        slideRefs: "Lecture 1, Slides 27-30",
        definition: "An attack surface is the sum of all reachable and exploitable vulnerabilities (entry points) in a system. Attack surfaces are categorized into three types: Network Attack Surface (network protocol vulnerabilities, communication link disruption, intruder attacks), Software Attack Surface (vulnerabilities in application, utility, or OS code, especially Web server software), and Human Attack Surface (vulnerabilities caused by personnel or outsiders such as social engineering, human error, and trusted insiders). Combining attack surface reduction with layering (defense in depth) systematically minimizes security risk.",
        romanUrdu: "Attack surface ka matlab hai woh tamaam darwaze aur points jahan se koi attacker aapke system mein ghus sakta hai ya vulnerability exploit kar sakta hai (jaise open ports, SQL injection wale web forms, ya phishing ka shikar hone wale employees). Security ka buniyadi usool hai ke attack surface ko jitna chota ho sake rakha jaye (unused ports band karna, unnecessary services hatana) aur uske sath Layering yaani Defense in Depth use ki jaye (multiple independent security controls jaise firewall + encryption + MFA). Choti attack surface aur deep layering mil kar 'Low security risk' banati hain.",
        analogy: "A medieval castle reduces its attack surface by having only one small entrance gate instead of ten doors, and applies layering (defense in depth) by placing a moat, outer wall, inner wall, and guards behind that gate.",
        keyPoints: [
          "Examples of attack surface points: open ports, SQL injection in web forms, code processing incoming data, social engineering.",
          "Automobile Attack Surface Case Study (Slide 27, 15 points): Smartphone, Remote Link Type App, Airbag ECU, OBD II, USB, Bluetooth, DSRC-Based Receiver (V2X) [Note: Slide 27 graphic prints typo 'DSRB'], Remote Key, Passive Keyless Entry, Vehicle Access System ECU, Steering and Braking ECU, Engine and Transmission ECU, Lighting System ECU, ADAS System ECU, TPMS.",
          "2x2 Risk Matrix (Slide 29): Small Surface + Deep Layering = Low Risk; Small + Shallow = Medium Risk; Large + Deep = Medium Risk; Large + Shallow = High Risk.",
          "Four Benefits of Attack Surface Analysis (Slide 30): (1) Assesses scale and severity of threats, (2) Shows developers/analysts where mechanisms are needed, (3) Helps designers shrink the attack surface, (4) Guides priorities for testing, hardening, and modifying services."
        ],
        mechanism: {
          title: "Attack Surface vs. Layering Risk Matrix (Lecture 1, Slide 29)",
          table: {
            headers: ["Layering (Defense in Depth)", "Small Attack Surface", "Large Attack Surface"],
            rows: [
              ["Shallow Layering", "Medium Security Risk", "High Security Risk"],
              ["Deep Layering", "Low Security Risk", "Medium Security Risk"]
            ]
          }
        },
        examTip: "Be ready to draw the 2x2 Layering vs. Attack Surface risk matrix and list all three attack surface categories with one concrete example for each.",
        commonMistakes: "Do not forget the Human Attack Surface; even perfectly patched software and firewalls fail if a trusted insider or social-engineered employee leaks credentials."
      },
      {
        id: "L1-7",
        title: "Attack Trees and Internet Banking Case Study",
        slideRefs: "Lecture 1, Slides 31-34",
        definition: "An attack tree is a hierarchical, branching structure that represents the set of potential techniques for exploiting security vulnerabilities to achieve a specific security incident. The attack goal is the root node; intermediate sub-nodes represent sub-goals; leaf nodes represent the distinct ways to initiate an attack. Every branching node is either an AND-node (all child sub-goals must be achieved) or an OR-node (at least one child sub-goal suffices).",
        romanUrdu: "Attack tree ek ulta darakht (hierarchical tree) hota hai jismein sab se upar Root Node par attacker ka final goal likha hota hai (maslan 'Bank account compromise'). Uske neeche branches aur sub-nodes woh alag-alag raste aur sub-goals dikhate hain jin se attacker wahan tak pahunch sakta hai, aur sab se neeche Leaf Nodes woh actual starting actions hote hain jin se attack shuru hota hai. Har node ya toh AND-node hota hai (saare sub-goals poore karna laazmi) ya OR-node hota hai (sirf koi ek sub-goal poora karna kaafi).",
        analogy: "To steal a car (Root), a thief can EITHER break the window AND hotwire the ignition (an AND-branch requiring both steps) OR steal the physical key fob (an OR-alternative that succeeds alone).",
        keyPoints: [
          "Tree components: Root node = final attack goal; Sub-nodes = intermediate sub-goals; Leaf nodes = concrete ways to initiate an attack (shown as shaded boxes in Slide 33).",
          "AND-node: ALL child sub-goals must be satisfied to achieve the parent goal.",
          "OR-node: AT LEAST ONE child sub-goal must be satisfied to achieve the parent goal.",
          "Internet Banking Authentication Attack Tree (Slide 33): Root = 'Bank account compromise'; spans 3 system domains: User Terminal & User (UT/U, 10 leaf nodes), Communications Channel (CC, 4 leaf nodes), Internet Banking Server (IBS, 3 leaf nodes) = 17 leaf nodes total.",
          "Five top-level branches under 'Bank account compromise': (1) User credential compromise (UT/U1a Surveillance, UT/U1b Theft of token/notes, Malicious software via UT/U2a Hidden code / UT/U2b Worms / UT/U2c Malicious emails, UT/U3a Smartcard analyzers, UT/U3b Smartcard reader manipulator, UT/U3c PIN brute force, CC2 Sniffing, User communication via UT/U4a Social engineering / UT/U4b Web page obfuscation / CC1 Pharming / IBS3 Web site manipulation), (2) Injection of commands (CC3 Active MiTM), (3) User credential guessing (IBS1 Brute force), (4) IBS2 Security policy violation (direct leaf), (5) Use of known authenticated session (CC4 Pre-defined session IDs / session hijacking).",
          "Source Note (Slide 33): No AND-arcs appear in the Slide 33 diagram, meaning all branching nodes in that specific figure are OR-nodes.",
          "Three Benefits of Attack Trees (Slide 34): (1) Effectively use information on attack patterns, (2) Guide system design and choice/strength of countermeasures, (3) Document attacks in structured form revealing key vulnerabilities."
        ],
        mechanism: {
          title: "Internet Banking Attack Tree Domain Breakdown (17 Leaf Nodes)",
          table: {
            headers: ["Component Domain", "Count", "Leaf Attack Initiation Techniques (Slide 33)"],
            rows: [
              ["User Terminal & User (UT/U)", "10", "UT/U1a User surveillance; UT/U1b Token/notes theft; UT/U2a Hidden code; UT/U2b Worms; UT/U2c Malicious emails; UT/U3a Smartcard analyzers; UT/U3b Reader manipulator; UT/U3c PIN brute force; UT/U4a Social engineering; UT/U4b Web page obfuscation"],
              ["Communications Channel (CC)", "4", "CC1 Pharming; CC2 Sniffing; CC3 Active man-in-the-middle; CC4 Pre-defined session IDs (session hijacking)"],
              ["Internet Banking Server (IBS)", "3", "IBS1 Brute force attacks; IBS2 Security policy violation; IBS3 Web site manipulation"]
            ]
          }
        },
        examTip: "Always clearly state what the Root Node, Sub-nodes, Leaf Nodes, AND-nodes, and OR-nodes represent, and remember the three domains (UT/U, CC, IBS) from the Internet Banking example.",
        commonMistakes: "Do not confuse leaf nodes (entry/initiation techniques at the bottom) with the root node (the attacker's ultimate objective at the top)."
      }
    ]
  },
  {
    id: "lec-02",
    number: "Lecture 2",
    title: "Basic Cryptography and Cryptanalysis",
    sourceFile: "Lec-02-02092026-100853am-08092026-083746am.pptx",
    slideCount: 26,
    overview: "Introduces core cryptographic vocabulary, symmetric versus asymmetric encryption paradigms, the formal symmetric cryptosystem model, Kerckhoffs's Principle, the three characterization dimensions of cryptographic systems, the four cryptanalysis attack models, brute-force timing benchmarks, and security requirements.",
    topics: [
      {
        id: "L2-1",
        title: "Core Cryptographic Terminologies",
        slideRefs: "Lecture 2, Slides 2-3",
        definition: "Plaintext is the original intelligible message, whereas Ciphertext is the coded unintelligible message produced by encryption. Enciphering (Encryption) is the process of converting plaintext into ciphertext; Deciphering (Decryption) is the process of restoring plaintext from ciphertext. Cryptography is the study of encryption schemes; Cryptanalysis is the study of techniques for deciphering a message without knowledge of the secret enciphering details; Cryptology encompasses both cryptography and cryptanalysis together.",
        romanUrdu: "Jab aap koi aam readable message likhte hain (maslan 'meet at 5'), toh woh Plaintext hai. Jab aap usay secret code mein badal dete hain takay koi parh na sake, toh us process ko Encryption (ya Enciphering) aur result ko Ciphertext kehte hain. Wapas original message nikalna Decryption (ya Deciphering) kehlata hai. Cryptography secret codes banane ka ilm hai, Cryptanalysis un codes ko key ke baghair todne ka ilm hai, aur in dono ko mila kar Cryptology kaha jata hai.",
        analogy: "Cryptography is the art of designing unpickable locks; Cryptanalysis is the art of lock-picking to test and break those locks; Cryptology is the entire science of lockmaking and lock-breaking combined.",
        keyPoints: [
          "Plaintext: original intelligible message (denoted X or P).",
          "Ciphertext: coded unintelligible message (denoted Y or C).",
          "Cryptography: study of encryption (creating secure codes).",
          "Cryptanalysis: breaking/deciphering ciphertext without secret key (Slide 3 states 'without any knowledge of the enciphering details'; note that under Kerckhoffs's Principle on Slide 10, the algorithm is assumed known and only the key is secret).",
          "Cryptology = Cryptography + Cryptanalysis."
        ],
        mechanism: {
          title: "Fundamental Encryption-Decryption Pipeline",
          steps: [
            "Plaintext (X) enters the Encryption Algorithm with Key (K).",
            "Ciphertext Y = E(K, X) is transmitted across an insecure channel.",
            "Receiver feeds Ciphertext (Y) and Key (K) into Decryption Algorithm.",
            "Original Plaintext X = D(K, Y) is recovered."
          ]
        },
        examTip: "Be precise with the three C-words: Cryptography (making codes), Cryptanalysis (breaking codes), Cryptology (both together).",
        commonMistakes: "Students frequently write 'Cryptography' when they mean 'Cryptology' as the umbrella field covering both code-making and code-breaking."
      },
      {
        id: "L2-2",
        title: "Symmetric-Key vs. Asymmetric-Key Cryptographic Algorithms",
        slideRefs: "Lecture 2, Slides 4-6",
        definition: "Symmetric-key (single-key or conventional) algorithms use the exact same secret key for both encryption and decryption, and are used to conceal blocks or streams of data of any size (messages, files, encryption keys, passwords). Asymmetric-key (two-key or public-key) algorithms use mathematically related key pairs (a public key and a private key) for encryption and decryption, and are used primarily for small blocks of data such as symmetric encryption keys and hash values in digital signatures.",
        romanUrdu: "Cryptographic algorithms do bare groups mein divide hote hain. Symmetric-key mein sender aur receiver dono ke paas bilkul ek hi secret key hoti hai; yeh bohot fast hoti hai is liye bare files, messages aur data streams encrypt karne ke liye use hoti hai (jaise DES, AES). Asymmetric-key mein do alag lekin mathematically linked keys hoti hain: ek Public Key aur ek Private Key. Yeh computationally slow hoti hai is liye poori movie ya badi file encrypt karne ke bajaye chote data blocks (jaise session keys exchange karne ya digital signatures banane) ke liye use hoti hai (jaise RSA).",
        analogy: "Symmetric encryption is like a padlock with two identical copies of the same metal key shared between two friends. Asymmetric encryption is like a mailbox with a public mail slot (anyone can drop a letter in using the Public Key) and a private key held only by the owner to open the box.",
        keyPoints: [
          "Symmetric-key synonyms: single-key, secret-key, conventional encryption.",
          "Symmetric usage: conceals blocks or streams of data of ANY size (messages, files, encryption keys, passwords).",
          "Asymmetric-key synonyms: two-key, public-key encryption.",
          "Asymmetric usage: conceals SMALL blocks of data (encryption keys, hash function values used in digital signatures).",
          "Source Note (Slide 5): The Slide 5 graphic labels the private key as 'Secret Key', though the slide text properly calls it 'private key' (in standard cryptography, 'secret key' refers to symmetric keys)."
        ],
        mechanism: {
          title: "Hybrid Usage Pattern in Practice (Supplementary Context)",
          steps: [
            "Asymmetric encryption safely exchanges a small symmetric session key (e.g., 128-bit AES key).",
            "Symmetric encryption then encrypts the bulk message or file payload at high speed."
          ]
        },
        examTip: "If asked 'Where is symmetric encryption used vs. asymmetric encryption?', explicitly state 'blocks/streams of any size (messages, files, keys, passwords)' vs. 'small blocks (encryption keys and hash values for digital signatures)'.",
        commonMistakes: "Do not claim asymmetric encryption is inherently more secure against cryptanalysis than symmetric encryption; Lecture 8 Slide 2 explicitly clarifies that neither is inherently superior against cryptanalysis."
      },
      {
        id: "L2-3",
        title: "Symmetric Encryption Model, Key Properties, and Kerckhoffs's Principle",
        slideRefs: "Lecture 2, Slides 7-11",
        definition: "In the formal symmetric cryptosystem model, a message source produces plaintext X, an encryption algorithm transforms it with secret key K into ciphertext Y = E(K, X), and the destination recovers X = D(K, Y) using the same key K delivered over a separate secure channel, while a cryptanalyst observes Y to estimate plaintext X_hat and key K_hat. Under Kerckhoffs's Principle, one must always assume the adversary knows the encryption and decryption algorithms completely; the security of a cipher must depend solely on the secrecy of the key.",
        romanUrdu: "Symmetric encryption model mein paanch main components hote hain: Plaintext X, Encryption Algorithm, Secret Key K (jo ek alag Secure Channel se receiver tak pahunchayi jati hai), Ciphertext Y = E(K, X), aur Decryption Algorithm X = D(K, Y). Key plaintext aur algorithm se bilkul independent hoti hai; agar ek hi message par do alag keys lagayein toh do bilkul alag ciphertexts banenge. Kerckhoffs's Principle cryptography ka sab se ahem golden rule hai: hamesha yeh maan kar chalo ke dushman ko tumhara algorithm poori tarah pata hai, lekin agar uske paas Secret Key nahi hai toh woh message decrypt nahi kar sakta. Isi principle ki wajah se AES jaise open standards ban sake aur saste hardware chips par implement ho sake.",
        analogy: "Everyone in the world knows exactly how a standard pin-tumbler door lock works internally (public algorithm), yet your home remains safe because only you have the exact cut pattern of your key (secret key).",
        keyPoints: [
          "Core equations: Y = E(K, X) and X = D(K, Y).",
          "Cryptanalyst outputs in Stallings model (Slide 8): estimated plaintext X_hat and estimated key K_hat.",
          "Four Key Properties (Slide 9): (1) Key is input alongside plaintext; (2) Key is independent of plaintext and algorithm; (3) Different keys produce different ciphertexts for the same plaintext; (4) Exact substitutions and transpositions performed depend on the key.",
          "Kerckhoffs's Principle (Slide 10): Adversary knows the encryption/decryption algorithm; cipher resistance relies ONLY on key secrecy.",
          "Practical benefit (Slide 11): Because algorithms need not be kept secret, manufacturers can publish standards and build low-cost hardware chip implementations. Thus the principal security problem in symmetric encryption is maintaining the secrecy of the key.",
          "Spelling note: Slide 10 spells 'Kerckhoff's principle'; Auguste Kerckhoffs's surname ends in 's' (Kerckhoffs's Principle)."
        ],
        mechanism: {
          title: "Five Ingredients of a Symmetric Cryptosystem",
          steps: [
            "1. Plaintext (X): Original readable data fed into the algorithm.",
            "2. Encryption Algorithm (E): Performs key-dependent substitutions and transpositions.",
            "3. Secret Key (K): Shared via a separate Secure Channel; independent of X and E.",
            "4. Ciphertext (Y = E(K, X)): Scrambled output sent over the insecure channel (observed by Cryptanalyst).",
            "5. Decryption Algorithm (D): Reverse of E; takes Y and K to restore X = D(K, Y)."
          ]
        },
        examTip: "Kerckhoffs's Principle is a near-guaranteed exam question. Always include BOTH parts: assume the adversary knows the algorithm, and security rests strictly on the secrecy of the key.",
        commonMistakes: "Never argue that hiding a proprietary algorithm ('security through obscurity') replaces key secrecy; Kerckhoffs's Principle explicitly rejects that."
      },
      {
        id: "L2-4",
        title: "Three Dimensions Characterizing Cryptographic Systems",
        slideRefs: "Lecture 2, Slides 12-14",
        definition: "Cryptographic systems are classified along three independent dimensions: (1) Type of operations used to transform plaintext into ciphertext: Substitution (mapping each plaintext element to another element) and Transposition (rearranging plaintext elements); (2) Number of keys used: Symmetric (single-key/secret-key/conventional) versus Asymmetric (two-key/public-key); (3) Way plaintext is processed: Block Cipher (processes one fixed-size block at a time) versus Stream Cipher (processes input continuously one element at a time).",
        romanUrdu: "Kisi bhi cryptographic system ko hum teen dimensions se categorize kar sakte hain. Pehli dimension: plaintext ko ciphertext mein badalne ka operation kya hai: Substitution (characters/bits ko doosre characters/bits se replace karna) ya Transposition (sirf unki positions aage peeche rearrange karna). Doosri dimension: kitni keys use ho rahi hain: ek hi key (Symmetric) ya do keys ka pair (Asymmetric). Teesri dimension: data kaise process hota hai: fixed-size chunks mein (Block cipher jaise DES/AES) ya lagataar ek-ek bit/byte ke stream mein (Stream cipher jaise Vernam).",
        analogy: "Sending books across town: a Block Cipher packs books into standardized 16-book cartons before shipping each carton, whereas a Stream Cipher hands books across a conveyor belt one by one continuously.",
        keyPoints: [
          "Dimension 1 (Operations): Substitution (elements mapped to other elements) vs. Transposition (elements rearranged without changing their values). Modern ciphers like DES and AES combine both (product ciphers).",
          "Dimension 2 (Number of keys): Symmetric (1 shared key) vs. Asymmetric (2 related keys: public & private).",
          "Dimension 3 (Plaintext processing): Block cipher (one block at a time -> one output block per input block) vs. Stream cipher (continuous element-by-element processing).",
          "Note: Slide 12 SmartArt was extracted via visual inspection to preserve all three dimensions accurately."
        ],
        mechanism: {
          title: "Three-Dimension Classification Matrix",
          table: {
            headers: ["Dimension", "Option A", "Option B"],
            rows: [
              ["1. Transformation Operations", "Substitution (replace elements)", "Transposition (rearrange positions)"],
              ["2. Number of Keys", "Symmetric (single shared key)", "Asymmetric (public/private key pair)"],
              ["3. Plaintext Processing", "Block Cipher (fixed-size blocks)", "Stream Cipher (continuous element-by-element)"]
            ]
          }
        },
        examTip: "When asked 'How are cryptographic systems characterized?', list all three dimensions AND both categories under each dimension.",
        commonMistakes: "Do not confuse Substitution with Transposition: in Transposition, the original letters remain in the ciphertext (just shuffled), whereas in Substitution, the letters themselves change."
      },
      {
        id: "L2-5",
        title: "Cryptanalysis Attack Models and Brute-Force Benchmarks",
        slideRefs: "Lecture 2, Slides 15-24",
        definition: "Attacking an encryption scheme uses either Cryptanalysis (exploiting algorithm structure and plaintext/ciphertext properties to deduce the plaintext or key) or a Brute-Force Attack (exhaustively trying every possible key until intelligible plaintext emerges, requiring half of all possible keys on average). Cryptanalysis is classified into four models by adversary knowledge: Ciphertext-Only Attack (COA, hardest), Known-Plaintext Attack (KPA), Chosen-Plaintext Attack (CPA), and Chosen-Ciphertext Attack (CCA).",
        romanUrdu: "Cipher todne ke do general tareeqe hain: Cryptanalysis (algorithm ki mathematical kamzoriyan ya language patterns use karna) aur Brute-Force Attack (har mumkin key try karna: average taur par total keys ka 50% yaani aadha keyspace try karne par sahi key mil jati hai). Cryptanalyst ke paas kitni information hai, is buniyad par 4 attack models hain: Ciphertext-Only (sirf ciphertext hai: sab se mushkil; is mein Brute-force, Statistical aur Pattern attacks use hote hain), Known-Plaintext (pehle ka koi plaintext-ciphertext pair mojood hai), Chosen-Plaintext (attacker apni marzi ka plaintext encrypt karwa sakta hai), aur Chosen-Ciphertext (attacker apni marzi ka ciphertext decrypt karwa sakta hai).",
        analogy: "COA is like trying to read a locked diary from outside. KPA is having one translated page from last week. CPA is slipping your own sentence into the author's hands to see how they encode it. CCA is getting the reader to decode a ciphertext you hand them.",
        keyPoints: [
          "Brute-force average work: 50% of keyspace (2^(k-1) trials for a k-bit key).",
          "Three common Ciphertext-Only methods (Slide 18): (1) Brute-Force Attack, (2) Statistical Attack (inherent language characteristics like English letter frequency), (3) Pattern Attack (repeating patterns in ciphertext).",
          "Relative difficulty (Slide 24): Only relatively weak algorithms fail a Ciphertext-Only attack; KPA, CPA, and CCA are easier for the attacker because more information is available.",
          "Stallings Table 2.2 Average Exhaustive Key Search Times (Slide 19): 32-bit (2^32 = 4.3e9): 35.8 min at 1/us, 2.15 ms at 10^6/us; 56-bit (2^56 = 7.2e16): 1142 years at 1/us, 10.01 hours at 10^6/us; 128-bit (2^128 = 3.4e38): 5.4e24 years / 5.4e18 years; 168-bit (2^168 = 3.7e50): 5.9e36 years / 5.9e30 years; 26-char permutation (26! = 4e26): 6.4e12 years / 6.4e6 years.",
          "Source Discrepancy Note (Slide 19): Slide 19 states brute-force attack is 'proportional to key size'; mathematically, effort grows EXPONENTIALLY with key size k (proportional to keyspace size 2^k). Also, Slide 22's Forouzan diagram erroneously colors Eve's decrypted Plaintext icon blue."
        ],
        mechanism: {
          title: "What the Cryptanalyst Knows in Each Model (Lecture 2, Slide 23)",
          table: {
            headers: ["Attack Model", "Known to Cryptanalyst"],
            rows: [
              ["Ciphertext-Only (COA)", "Encryption algorithm + Ciphertext (hardest for attacker)"],
              ["Known-Plaintext (KPA)", "Algorithm + Ciphertext + One or more (Plaintext, Ciphertext) pairs from the secret key"],
              ["Chosen-Plaintext (CPA)", "Algorithm + Ciphertext + Plaintext chosen by cryptanalyst + its resulting Ciphertext"],
              ["Chosen-Ciphertext (CCA)", "Algorithm + Ciphertext + Ciphertext chosen by cryptanalyst + its decrypted Plaintext"]
            ]
          }
        },
        examTip: "Always remember that brute-force average time uses HALF the keyspace (2^(k-1) keys), and distinguish clearly between KPA (passive old pair) vs. CPA (attacker actively chooses plaintext).",
        commonMistakes: "Do not confuse brute-force scaling as linear in key size k; adding just 1 bit to key length DOUBLES the search space."
      },
      {
        id: "L2-6",
        title: "Encryption Scheme Security Requirements (Unconditional vs. Computational)",
        slideRefs: "Lecture 2, Slide 25",
        definition: "An encryption scheme is unconditionally secure if, no matter how much time or computing power an opponent has, it is information-theoretically impossible to decrypt the ciphertext because the required information is simply absent (only the One-Time Pad achieves this). An encryption scheme is computationally secure if either the cost of breaking the cipher exceeds the value of the encrypted information, or the time required to break the cipher exceeds the useful lifetime of the information.",
        romanUrdu: "Kisi encryption scheme ko secure kehne ke do meyaar hain. Unconditionally secure ka matlab hai ke attacker ke paas chahe infinite supercomputers aur infinite waqt ho, phir bhi woh ciphertext nahi tod sakta kyunke ciphertext mein plaintext ki koi mathematical clue mojood hi nahi hoti (sirf One-Time Pad aisa hai). Practical duniya mein hum Computationally secure ciphers use karte hain (jaise AES ya RSA), jahan ya toh cipher todne ka kharcha (cost) us data ki qeemti value se zyada hota hai, ya todne mein lagne wala waqt (time) us information ki useful lifetime se zyada hota hai.",
        analogy: "Protecting a secret military attack plan valid for 48 hours with a cipher that costs $10 billion and takes 500 years to crack is computationally secure: by the time it is broken, the information is worthless.",
        keyPoints: [
          "Unconditionally secure: Impossible to break even with unlimited time/compute (information-theoretic security; One-Time Pad is the sole practical example).",
          "Computationally secure Criterion 1: Cost of breaking > Value of the encrypted information.",
          "Computationally secure Criterion 2: Time to break > Useful lifetime of the information.",
          "Supplementary Note: In Stallings, a scheme is computationally secure if it meets ONE OR BOTH of the cost/time criteria."
        ],
        mechanism: {
          title: "Evaluating Real-World Cipher Viability",
          steps: [
            "Check whether ciphertext leaks zero statistical information (Unconditional Security: requires key length >= message length, truly random, single use).",
            "For practical ciphers with fixed keys (e.g., AES-128), evaluate adversary cost and time against data value and data lifetime.",
            "Update algorithms (e.g., migrating DES 56-bit -> AES 128-bit) whenever hardware advances push breaking time below data lifetime."
          ]
        },
        examTip: "Quote both exact computational security conditions (Cost > Value; Time > Useful Lifetime) and name the One-Time Pad as the unconditionally secure cipher.",
        commonMistakes: "Do not say AES-256 is unconditionally secure; AES has a finite keyspace (2^256), so it is computationally secure, not unconditionally secure."
      }
    ]
  },
  {
    id: "lec-03",
    number: "Lecture 3",
    title: "Substitution Techniques",
    sourceFile: "3-Substitution-DES-CEN451-BSE-Fall2019-08092026-081304am.pptx",
    slideCount: 43,
    overview: "Covers classical substitution ciphers in full depth: Monoalphabetic ciphers (Caesar, Additive, Multiplicative, and statistical frequency/digram/trigram cryptanalysis) and Polyalphabetic ciphers (Hill cipher encryption, decryption, known-plaintext cryptanalysis, Vernam cipher, and One-Time Pad).",
    topics: [
      {
        id: "L3-1",
        title: "Substitution Principle and Monoalphabetic Ciphers",
        slideRefs: "Lecture 3, Slides 3-4",
        definition: "A substitution cipher replaces each plaintext element (letter, number, symbol, or bit pattern) with a corresponding ciphertext element. In a monoalphabetic cipher, the relationship between a plaintext symbol and its ciphertext symbol is strictly one-to-one across the entire message: every occurrence of a plaintext letter maps to the exact same ciphertext letter.",
        romanUrdu: "Substitution technique mein hum plaintext ke letters ya bits ki jagah doosre letters ya bits replace kar dete hain. Monoalphabetic cipher sab se sada type hai jismein mapping hamesha one-to-one hoti hai: yaani agar plaintext 'hello' mein pehla 'l' ban gaya 'O', toh doosra 'l' bhi laazmi 'O' hi banega ('KHOOR'). Isi one-to-one property ki wajah se English language ki letter frequencies ciphertext mein bilkul zahir ho jati hain aur yeh ciphers asani se toot jate hain.",
        analogy: "A monoalphabetic cipher is like a fixed secret decoder ring that you never rotate during the message: every 'e' on the page always stamps out the exact same symbol.",
        keyPoints: [
          "Applies to both characters (classical ciphers) and bit patterns (modern S-boxes).",
          "Two main branches: Monoalphabetic (1-to-1 mapping) and Polyalphabetic (1-to-many mapping).",
          "Example (Slide 4): 'hello' -> 'KHOOR' (both 'l' characters map to 'O').",
          "Course convention (Slide 6): Plaintext is written in lowercase (a..z), Ciphertext in UPPERCASE (A..Z), mapped to Z_26 = {00, 01, ..., 25}."
        ],
        mechanism: {
          title: "Standard CEN-451 Alphabet Indexing Table (Z_26)",
          table: {
            headers: ["Letters", "a-g", "h-n", "o-u", "v-z"],
            rows: [
              ["Index (00-25)", "a=00 b=01 c=02 d=03 e=04 f=05 g=06", "h=07 i=08 j=09 k=10 l=11 m=12 n=13", "o=14 p=15 q=16 r=17 s=18 t=19 u=20", "v=21 w=22 x=23 y=24 z=25"]
            ]
          }
        },
        examTip: "Always index a = 0 and z = 25 (NOT a = 1) in CEN-451! Using 1-based indexing breaks every mod 26 formula.",
        commonMistakes: "Forgetting 0-indexing (putting a = 1) or forgetting to wrap negative numbers back into 0..25 by adding 26."
      },
      {
        id: "L3-2",
        title: "Caesar Cipher, Additive Cipher, and Frequency Analysis",
        slideRefs: "Lecture 3, Slides 5-12",
        definition: "The Caesar cipher is a monoalphabetic cipher that shifts each alphabet letter 3 places forward with wrap-around (Z wraps to A). Its generalization to any shift key k in Z_26 is the Additive Cipher: Encryption C = (P + k) mod 26 and Decryption P = (C - k) mod 26. Because k = 0 leaves plaintext unchanged, there are only 25 useful keys, making the additive cipher trivially broken by either brute-force (trying all 25 shifts) or statistical frequency analysis (matching the most frequent ciphertext letter to English 'e').",
        romanUrdu: "Caesar cipher mein har letter ko alphabet mein 3 kadam aage shift kar dete hain (k = 3). Agar shift 3 ke bajaye koi bhi number k (1 se 25 tak) ho, toh usay Additive Cipher kehte hain: encrypt karne ke liye (P + k) mod 26 aur decrypt karne ke liye (C - k) mod 26. Is mein sirf 25 useful keys hoti hain (k = 0 bekaar hai kyunke plaintext wahi rehta hai). Isay do tareeqon se foran toda ja sakta hai: (1) Brute-Force (saari 25 keys check kar lo), ya (2) Statistical Frequency Analysis (ciphertext mein sab se zyada aane wala letter check karo: English mein sab se zyada 'e' aata hai, toh k = (most_frequent_CT - 4) mod 26).",
        analogy: "Think of a 26-hour clock labeled A(0) through Z(25): encryption moves the clock hand forward by k hours, and decryption winds it backward by k hours.",
        keyPoints: [
          "Caesar Cipher: fixed shift k = 3 ('meet me after the toga party' -> 'PHHW PH DIWHU WKH WRJD SDUWB').",
          "Additive Cipher formulas: C = (P + k) mod 26; P = (C - k) mod 26. Domain: P, C, k in Z_26.",
          "Useful keyspace size: 25 keys (k in {1..25}); k = 0 is the identity mapping.",
          "Top English letter frequencies (Slide 11): E (12.7%), T (9.1%), A (8.2%), O (7.5%), I (7.0%), N (6.7%), S (6.3%), H (6.1%), R (6.0%).",
          "Source Discrepancy Note (Slide 11): Forouzan's table prints K=0.08, J=0.02, Q=0.01, X=0.01, Z=0.01 (off by ~10x from real percentages; sum = 98.93). In Slide 12, ignoring two leftover line-break hyphens leaves 92 letters where I appears 14 times -> k = (8 - 4) = 4."
        ],
        mechanism: {
          title: "Statistical Attack Workflow on Additive Cipher (Slide 12)",
          steps: [
            "Step 1: Count occurrences of every letter in the intercepted ciphertext (Slide 12: I=14, V=13, S=12).",
            "Step 2: Assume the highest-frequency ciphertext letter corresponds to English 'e' (index 04).",
            "Step 3: Compute candidate key k = (index(I) - index(e)) mod 26 = (8 - 4) mod 26 = 4.",
            "Step 4: Decrypt with P = (C - 4) mod 26; verify intelligible English ('the house is now for sale...'). If unintelligible, test next candidate ('t' = 19 or 'a' = 0)."
          ]
        },
        examTip: "Remember E (12.7%), T (9.1%), A (8.2%), O (7.5%) and the exact key-recovery shortcut k = (C_max - 4) mod 26.",
        commonMistakes: "Forgetting to subtract 4 (index of 'e') modulo 26 or leaving a negative remainder during decryption (e.g., (0 - 15) mod 26 = -15 + 26 = 11 = 'l', NOT -15)."
      },
      {
        id: "L3-3",
        title: "Multiplicative Cipher",
        slideRefs: "Lecture 3, Slides 13-14",
        definition: "A multiplicative cipher is a monoalphabetic substitution cipher over Z_26 where encryption multiplies the plaintext value by a key k in Z_26* (C = (P x k) mod 26) and decryption multiplies the ciphertext value by the modular multiplicative inverse k^-1 mod 26 (P = (C x k^-1) mod 26). A key k is valid if and only if gcd(k, 26) = 1, yielding exactly 12 keys in Z_26* = {1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25} (11 non-trivial keys excluding k = 1).",
        romanUrdu: "Multiplicative cipher mein hum key ko add karne ke bajaye plaintext ke sath multiply karte hain: C = (P * k) mod 26. Decryption ke liye hum divide nahi kar sakte (modular arithmetic mein direct division nahi hoti), balkay k ka multiplicative inverse k^-1 mod 26 nikal kar multiply karte hain: P = (C * k^-1) mod 26. Har number valid key nahi ban sakta: sirf woh numbers valid hain jinka 26 ke sath GCD = 1 ho (yaani odd numbers excluding 13). Total sirf 12 keys valid hain (aur k = 1 bekaar hai kyunke P * 1 = P), is liye brute-force se yeh Additive se bhi tez toot jata hai!",
        analogy: "Multiplying by a key k that shares a factor with 26 (like k = 2) is like a broken elevator that sends two different floors to the exact same room (e.g., a=0 and n=13 both map to 0 = 'A'), making decryption ambiguous and impossible.",
        keyPoints: [
          "Encryption: C = (P x k) mod 26. Decryption: P = (C x k^-1) mod 26.",
          "Valid key set Z_26* (gcd(k, 26) = 1): {1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25}: only 12 keys total (11 useful keys since k=1 is identity).",
          "Inverse pairs in Z_26*: (1,1), (3,9), (5,21), (7,15), (11,19), (17,23), (25,25).",
          "Worked Example (Slide 14): 'hello' with k = 7 -> 'XCZZU'; decrypting with 7^-1 mod 26 = 15 recovers 'hello'.",
          "Source Discrepancy Note (Slide 13): Slide 13's Bob/Decryption diagram mistakenly prints 'C = (P x k^-1) mod 26' with C and P swapped. The mathematically correct decryption formula is P = (C x k^-1) mod 26."
        ],
        mechanism: {
          title: "Complete Multiplicative Inverse Lookup Table in Z_26*",
          table: {
            headers: ["Key k", "1", "3", "5", "7", "9", "11", "15", "17", "19", "21", "23", "25"],
            rows: [
              ["Inverse k^-1 mod 26", "1", "9", "21", "15", "3", "19", "7", "23", "11", "5", "17", "25"]
            ]
          }
        },
        examTip: "Memorize why even numbers and 13 are forbidden keys: gcd(k, 26) != 1 means no multiplicative inverse exists modulo 26, so two different plaintext letters collide to the same ciphertext letter.",
        commonMistakes: "Never write P = C / k in modular arithmetic, and do not copy Slide 13's diagram typo that swaps C and P."
      },
      {
        id: "L3-4",
        title: "General Monoalphabetic Cryptanalysis (Frequency, Digrams, Trigrams)",
        slideRefs: "Lecture 3, Slides 15-22",
        definition: "Even when a monoalphabetic cipher uses an arbitrary permutation of all 26 letters (26! ≈ 4 x 10^26 keys, defeating brute force), it remains easily breakable by exploiting the statistical structure of the plaintext language: single-letter relative frequencies, common two-letter combinations (digrams), common three-letter combinations (trigrams), and contextual trial and error.",
        romanUrdu: "Agar koi arbitrary monoalphabetic permutation use kare toh total 26! keys hoti hain: brute-force karna namumkin lagta hai. Lekin kyunke mapping phir bhi one-to-one hai, English language ki natural frequencies ciphertext mein bilkul preserve rehti hain. Cryptanalyst 6 steps mein isay tod deta hai: pehle ciphertext ke har letter ki relative frequency nikal kar English table (E, T, A, O...) se compare karta hai; phir common digrams (TH, HE, IN, ER...) aur trigrams (THE, ING, AND...) dhoondhta hai. Maslan Slides 15-21 mein P (13.33%) aur Z (11.67%) sab se zyada aaye, digram ZW 3 dafa aaya -> Z=t, W=h, P=e ('the'), aur ZWSZ bana 'that' -> S=a. Baqi letters context se khul jate hain!",
        analogy: "Putting a different mask on every actor in a play does not hide who the lead hero is: the character who speaks the most lines (e) and always appears next to their sidekick (th / the) gives themselves away immediately.",
        keyPoints: [
          "Keyspace of arbitrary monoalphabetic cipher: 26! ≈ 4.03 x 10^26 (immune to brute force, vulnerable to frequency analysis).",
          "Top English digrams (Slide 18): TH, HE, IN, ER, AN, RE, ED, ON, ES, ST, EN, AT, TO, NT, HA, ND, OU, EA, NG, AS, OR, TI, IS, ET, IT, AR, TE, SE, HI, OF.",
          "Top English trigrams (Slide 18): THE, ING, AND, HER, ERE, ENT, THA, NTH, WAS, ETH, FOR, DTH.",
          "Lecture Case Study (Slides 15-21, 120 chars): Top frequencies P=13.33% (16), Z=11.67% (14), S=8.33%, U=8.33% -> ZW='th', ZWP='the', ZWSZ='that' -> recovers 'it was disclosed yesterday that several informal but direct contacts have been made with political representatives of the viet cong in moscow'.",
          "Countermeasure (Slide 22): Provide multiple substitutes for a single plaintext letter (leading to polyalphabetic ciphers)."
        ],
        mechanism: {
          title: "Six-Step Monoalphabetic Frequency Attack (Slides 16-21)",
          steps: [
            "Step 1: Compute relative percentage frequency of all 26 ciphertext letters.",
            "Step 2: Map top ciphertext frequencies (P, Z) to highest English letters (e, t), and group high vs. rare letter sets.",
            "Step 3: Search for recurring two-letter (digram) and three-letter (trigram) patterns.",
            "Step 4: Match frequent digram ZW -> 'th' and trigram ZWP -> 'the' (confirming Z=t, W=h, P=e).",
            "Step 5: Recognize pattern ZWSZ -> 'th_t' = 'that', establishing S = a.",
            "Step 6: Fill in partial plaintext across all lines and deduce remaining letters by word patterns and trial-and-error."
          ]
        },
        examTip: "Be able to explain WHY a 26! keyspace does NOT make a monoalphabetic cipher secure: one-to-one mapping preserves single-letter, digram, and trigram language statistics.",
        commonMistakes: "Do not assume the highest-frequency ciphertext letter MUST always be 'e' in short messages; digrams ('th') and trigrams ('the') confirm the mapping."
      },
      {
        id: "L3-5",
        title: "Polyalphabetic Ciphers",
        slideRefs: "Lecture 3, Slides 23-25",
        definition: "A polyalphabetic cipher is a substitution cipher in which each occurrence of a plaintext character may be replaced by a different ciphertext character depending on both the character and its position in the message. The relationship between plaintext and ciphertext symbols is one-to-many, governed by a stream of subkeys k = {k_1, k_2, k_3, ...} where k_i enciphers the i-th plaintext character.",
        romanUrdu: "Monoalphabetic cipher ki kamzori door karne ke liye Polyalphabetic cipher banaya gaya. Is mein mapping one-to-many hoti hai: yaani agar 'a' message ke shuru mein 'D' bana hai toh darmiyan mein 'N' ban sakta hai. Har ciphertext character do cheezon par depend karta hai: plaintext letter khud kya hai, aur message mein uski position kya hai (subkey stream k_1, k_2, k_3... ke zariye). Is se language ki single-letter frequency distribution flat/chhup jati hai.",
        analogy: "Unlike a fixed decoder ring, a polyalphabetic cipher rotates the ring to a new setting after every letter according to a secret sequence of shift keys.",
        keyPoints: [
          "Mapping relationship: one-to-many (same plaintext letter encrypts to different ciphertext letters at different positions).",
          "Ciphertext depends on BOTH plaintext character(s) and their position in the message.",
          "Key structure: stream of subkeys k = {k_1, k_2, k_3, ...}, where k_i enciphers the i-th character.",
          "Security benefit: flattens single-letter frequency distributions, defeating simple single-letter frequency analysis.",
          "Examples taught in Lecture 3: Hill Cipher, Vernam Cipher, and One-Time Pad."
        ],
        mechanism: {
          title: "Subkey Stream Application",
          steps: [
            "Represent the key as an ordered stream k = {k_1, k_2, k_3, ...}.",
            "Apply subkey k_1 to plaintext symbol p_1 -> c_1, k_2 to p_2 -> c_2, and in general k_i to p_i -> c_i.",
            "Because k_i varies by position, repeated plaintext letters map to distinct ciphertext letters."
          ]
        },
        examTip: "Contrast the exact mapping words: Monoalphabetic = 'one-to-one'; Polyalphabetic = 'one-to-many' (dependent on both character and position).",
        commonMistakes: "Do not claim polyalphabetic ciphers are completely unbreakable; only the One-Time Pad is unbreakable, while periodic or linear polyalphabetic ciphers (like Hill) remain vulnerable to specialized cryptanalysis."
      },
      {
        id: "L3-6",
        title: "Hill Cipher and Known-Plaintext Cryptanalysis",
        slideRefs: "Lecture 3, Slides 26-38",
        definition: "The Hill cipher is a multi-letter polyalphabetic block substitution cipher that divides plaintext into equal-sized blocks of m letters (padding with bogus letters such as 'z' if needed) and multiplies each row vector by an invertible m x m key matrix K modulo 26: Encryption C = P K mod 26, Decryption P = C K^-1 mod 26, where gcd(det(K), 26) = 1. Although strong against ciphertext-only attacks (hiding single-letter and, for 3x3, two-letter frequencies), Hill is linear and easily broken by a Known-Plaintext Attack using m linearly independent pairs: Y = X K mod 26 implies K = X^-1 Y mod 26.",
        romanUrdu: "Hill cipher ek block-level polyalphabetic cipher hai jismein hum ek letter ko akele encrypt nahi karte, balkay m letters ka poora block ek sath m x m key matrix K se multiply karte hain. CEN-451 lectures mein ROW-VECTOR convention use hoti hai: plaintext block ek horizontal row vector P hota hai aur C = P * K mod 26. Decryption ke liye matrix K ka modular inverse K^-1 mod 26 zaroori hai (jo sirf tab exist karta hai jab gcd(det(K), 26) = 1 ho). Hill cipher ciphertext-only attack ke khilaf mazboot hai kyunke yeh letter frequencies aur (3x3 mein) digram frequencies chhupa deta hai. Lekin yeh linear equations par mabni hai, is liye Known-Plaintext Attack se foran toot jata hai: agar attacker ko m pairs mil jayein (matrices X aur Y), toh seedha K = X^-1 * Y mod 26 se key matrix nikal aata hai!",
        analogy: "Instead of swapping ingredients one by one, Hill cipher puts m letters into a blender (matrix multiplication) so every output letter is a weighted mix of all m input letters in that block.",
        keyPoints: [
          "CEN-451 Matrix Convention (Slides 28-38): ROW-VECTOR multiplication on the left -> C = P K mod 26, P = C K^-1 mod 26, and Known-Plaintext K = X^-1 Y mod 26 (also written K = P^-1 C mod 26).",
          "Invertibility requirement: Key matrix K must be square (m x m) and invertible in Z_26, i.e., gcd(det(K), 26) = 1.",
          "Padding: If message length is not a multiple of m, append bogus filler letters (e.g., 'z' in Slide 32: 'codeisready' -> 'codeisreadyz' for m = 4).",
          "Strengths (Slide 33): Completely hides single-letter frequencies; larger m hides more; a 3x3 Hill cipher hides both single-letter and two-letter frequencies; strong against Ciphertext-Only Attacks.",
          "Weakness (Slide 34): Completely broken by a Known-Plaintext Attack using m invertible plaintext-ciphertext blocks: K = X^-1 Y mod 26. If chosen X is not invertible in Z_26, collect more pairs until an invertible X is formed.",
          "Source Discrepancy Note (Slide 32): In Slide 32's 4x4 example ('codeisreadyz'), two entries of C are misprinted from Forouzan's errata (C[2,4]=11 instead of 07, C[3,1]=11 instead of 05) and the printed text 'OHKNIHGKLISS' contradicts both its own matrix ('OHKNIHGLLISS') and the mathematically verified ciphertext ('OHKNIHGHFISS')."
        ],
        mechanism: {
          title: "Hill Cipher Encryption, Decryption, and Known-Plaintext Attack",
          steps: [
            "Encryption: Convert plaintext to 0..25, split into row vectors of length m (pad with 'z' if needed), compute C = P K mod 26.",
            "Decryption: Verify gcd(det(K), 26) = 1, compute K^-1 mod 26, recover P = C K^-1 mod 26.",
            "Known-Plaintext Attack: Stack m known plaintext blocks as rows of m x m matrix X and matching ciphertext blocks as rows of Y. Compute X^-1 mod 26, then recover K = X^-1 Y mod 26. Verify K on remaining pairs."
          ]
        },
        examTip: "Always check matrix order before multiplying! In CEN-451, P is on the LEFT (C = P K mod 26), NOT on the right (K P). Reversing the multiplication order gives a completely different ciphertext.",
        commonMistakes: "Putting the column vector on the right (K P instead of P K), forgetting to reduce negative cofactors modulo 26 when finding K^-1, or forgetting to verify gcd(det(X), 26) = 1."
      },
      {
        id: "L3-7",
        title: "Vernam Cipher and One-Time Pad (OTP)",
        slideRefs: "Lecture 3, Slides 39-42",
        definition: "The Vernam cipher is a binary stream substitution cipher that combines each plaintext bit p_i with a keystream bit k_i using bitwise exclusive-OR (XOR): Encryption c_i = p_i XOR k_i and Decryption p_i = c_i XOR k_i, using a keyword as long as the plaintext with no statistical relationship to it. The One-Time Pad (OTP) improves on the Vernam cipher by requiring the key to be truly random, as long as the message, used to encrypt only a single message, and then discarded forever, achieving unconditional (unbreakable) security.",
        romanUrdu: "Vernam cipher letters ke bajaye seedha binary bits (0 aur 1) par kaam karta hai. Yeh plaintext ke har bit p_i ko keystream ke bit k_i ke sath XOR kar deta hai (c_i = p_i XOR k_i). XOR ki khoobsurti yeh hai ke decryption ke liye bilkul wahi operation dobara lagta hai (p_i = c_i XOR k_i = p_i XOR k_i XOR k_i = p_i). One-Time Pad (OTP) Vernam cipher ka perfect upgrade hai jis mein 3 sakht shartein hoti hain: (1) key truly random ho, (2) key ki length kam az kam message ke barabar ho, aur (3) har key sirf EK dafa use ho kar destroy kar di jaye. OTP unconditionally secure hai: isay todna mathematically impossible hai: lekin iske do bade masle hain: itni zyada truly random keys generate karna, aur har message ke liye utni hi lambi key securely receiver tak pahunchana (key distribution problem).",
        analogy: "Think of a secret pad of single-use lottery numbers: once Alice and Bob use page 1 to scramble one message, they tear out page 1 and burn it. Even if an enemy intercepts the ciphertext, every possible plaintext of that length is equally likely.",
        keyPoints: [
          "Vernam formulas: Encryption c_i = p_i XOR k_i; Decryption p_i = c_i XOR k_i. (Source Note: Slide 39 omits the encryption equation right after 'expressed as follows:' and prints only the legend; Slide 40 prints the decryption formula.)",
          "XOR self-inverse property: (p XOR k) XOR k = p XOR (k XOR k) = p XOR 0 = p.",
          "One-Time Pad 3 strict rules: (1) Truly random key, (2) Key length = message length (no repetition), (3) Single use only (discard after one message; new key for every new message).",
          "OTP Advantages (Slide 42): Output is completely random with zero statistical relationship to plaintext; ciphertext reveals zero information about plaintext; unconditionally unbreakable.",
          "OTP Disadvantages (Slide 42): (1) Practical difficulty of generating huge quantities of truly random keys; (2) Massive key distribution and protection problem (key must be as long as every message sent)."
        ],
        mechanism: {
          title: "XOR Truth Table Driving Vernam & OTP",
          table: {
            headers: ["Plaintext Bit (p_i)", "Key Bit (k_i)", "Ciphertext (c_i = p_i XOR k_i)", "Decryption (c_i XOR k_i)"],
            rows: [
              ["0", "0", "0", "0"],
              ["0", "1", "1", "0"],
              ["1", "0", "1", "1"],
              ["1", "1", "0", "1"]
            ]
          }
        },
        examTip: "Never confuse Vernam with OTP in an exam! Vernam is the XOR bit-stream mechanism (whose keystream could be generated or repeated), while OTP adds the strict requirement of a truly random, non-repeating, single-use key.",
        commonMistakes: "Reusing a One-Time Pad key on two messages destroys unconditional security immediately because C1 XOR C2 = (P1 XOR K) XOR (P2 XOR K) = P1 XOR P2, cancelling the key completely."
      }
    ]
  },
  {
    id: "lec-04",
    number: "Lecture 4",
    title: "Transposition Techniques",
    sourceFile: "4-Transposition-DES-15092026-081451am.pptx",
    slideCount: 13,
    overview: "Covers transposition (permutation) ciphers that reorder plaintext symbol positions without altering symbol values: Keyless transposition, Keyed block transposition, Columnar transposition (including manual and algorithmic DecKey derivation), and Double transposition.",
    topics: [
      {
        id: "L4-1",
        title: "Transposition Principle and Keyless Transposition Ciphers",
        slideRefs: "Lecture 4, Slides 2-5",
        definition: "A transposition cipher does not substitute one symbol for another; instead, it changes the location of plaintext symbols by performing a permutation (reordering). A keyless transposition cipher uses a fixed geometric table pattern agreed upon by sender and receiver with no secret permutation key, such as writing plaintext row by row into a table of fixed columns and transmitting column by column (or vice versa).",
        romanUrdu: "Substitution mein hum letters badal dete thay, lekin Transposition mein letters wahi rehte hain: sirf unki jagah (position/order) badal di jati hai. Keyless transposition sab se simple type hai jismein koi permutation key nahi hoti, bas sender aur receiver columns ki tadaad par agree kar lete hain. Maslan plaintext 'meet me at the park' ko 4 columns wale table mein row-by-row likha jata hai aur column-by-column read kar ke ciphertext 'MMTAEEHREAEKTTP' bana liya jata hai.",
        analogy: "Like seating 15 students into 4 columns row by row, then calling attendance down each vertical column instead of across each row: the exact same students are present, just listed in a scrambled order.",
        keyPoints: [
          "Core property: Character frequencies remain 100% identical to the plaintext (only positions change).",
          "Two keyless table patterns (Slide 3): (1) Write column-by-column, transmit row-by-row; (2) Write row-by-row, transmit column-by-column.",
          "Worked Example (Slide 4): 'meet me at the park' (15 letters) in 4 columns row-by-row -> read column-by-column -> 'MMTAEEHREAEKTTP'.",
          "Fixed step pattern (Slide 5): Adjacent indices in each column differ by the number of columns (4): (01, 05, 09, 13), (02, 06, 10, 14), (03, 07, 11, 15), and (04, 08, 12).",
          "Source Discrepancy Note (Slide 5): Slide 5's bullet text misprints '(02, 06, 10, 13)' instead of '(02, 06, 10, 14)' and omits '04' in '(08, 12)' (though the position table directly above it correctly shows 14 and 04)."
        ],
        mechanism: {
          title: "Keyless 4-Column Table Layout ('meet me at the park')",
          table: {
            headers: ["Col 1", "Col 2", "Col 3", "Col 4"],
            rows: [
              ["m (01)", "e (02)", "e (03)", "t (04)"],
              ["m (05)", "e (06)", "a (07)", "t (08)"],
              ["t (09)", "h (10)", "e (11)", "p (12)"],
              ["a (13)", "r (14)", "k (15)", "(empty)"]
            ]
          }
        },
        examTip: "In a transposition cipher, check your answer by verifying that the letter count of every character in the ciphertext equals the letter count in the plaintext.",
        commonMistakes: "Forgetting to remove spaces before filling the table or reading rows instead of columns at the output step."
      },
      {
        id: "L4-2",
        title: "Keyed Block Transposition Ciphers",
        slideRefs: "Lecture 4, Slides 6-7",
        definition: "In a keyed transposition cipher, plaintext is divided into fixed-size groups called blocks (padded with bogus characters such as 'z' to fill the last block), and a permutation key is used to reorder the characters within each block independently.",
        romanUrdu: "Keyed transposition mein hum plaintext ko barabar size ke blocks mein baant dete hain (agar aakhri block kam par jaye toh 'z' jaise bogus character se pad kar dete hain). Phir har block ke andar characters ki positions ko ek secret key ke mutabiq permute kar diya jata hai. Maslan 'Enemy attacks tonight' (19 letters) mein ek 'z' add kar ke 20 letters banaye, 5-5 ke 4 blocks mein baanta, aur key (3, 1, 4, 5, 2) lagayi: iska matlab har block ka 3rd letter 1st position par, 1st letter 2nd par, 4th letter 3rd par, 5th letter 4th par, aur 2nd letter 5th position par aa jayega.",
        analogy: "Dividing a deck of 20 cards into four 5-card hands and applying the exact same secret shuffling pattern to each 5-card hand.",
        keyPoints: [
          "Padding: 'Enemy attacks tonight' has 19 letters -> add 'z' -> 20 letters -> 4 blocks of size 5: 'enemy', 'attac', 'kston', 'ightz'.",
          "Key reading direction (Slide 7): Top row = source position (3, 1, 4, 5, 2), bottom row = destination position (1, 2, 3, 4, 5). Follow downward for encryption, upward for decryption.",
          "Worked result (Slide 7): 'enemy' -> 'EEMYN', 'attac' -> 'TAACT', 'kston' -> 'TKONS', 'ightz' -> 'HITZG'."
        ],
        mechanism: {
          title: "Block-Size 5 Keyed Permutation on 'enemy'",
          table: {
            headers: ["Destination Position", "1", "2", "3", "4", "5"],
            rows: [
              ["Source Position (Key)", "3", "1", "4", "5", "2"],
              ["Plaintext 'enemy' (1..5)", "e (pos 3)", "e (pos 1)", "m (pos 4)", "y (pos 5)", "n (pos 2)"],
              ["Encrypted Block", "E", "E", "M", "Y", "N"]
            ]
          }
        },
        examTip: "Always read the CEN-451 permutation key as 'Source position goes to Destination position': EncKey = (3, 1, 4, 5, 2) means source 3 becomes destination 1.",
        commonMistakes: "Interpreting (3, 1, 4, 5, 2) backward (putting position 1 into position 3) produces the inverse permutation (decryption instead of encryption)."
      },
      {
        id: "L4-3",
        title: "Columnar Transposition and Deriving the Decryption Key",
        slideRefs: "Lecture 4, Slides 8-11",
        definition: "Columnar transposition combines keyless and keyed transposition into three steps for stronger scrambling: (1) Write plaintext into a table row by row (keyless), (2) Permute/reorder the columns according to the encryption key EncKey (keyed), (3) Read the resulting table column by column (keyless). Because it is customary to maintain separate encryption and decryption keys, DecKey is derived from EncKey by inverting the permutation via either the 3-step manual process (Add index, Swap rows, Sort by bottom index) or the loop algorithm DecKey[EncKey[index]] <- index.",
        romanUrdu: "Columnar transposition keyless aur keyed dono approaches ko mila kar zyada strong scrambling banata hai. Iske 3 steps yaad rakhein: (1) Plaintext ko table mein row-by-row likho (keyless), (2) Columns ko EncKey ke mutabiq reorder karo (keyed), (3) Naye table ko column-by-column read kar ke ciphertext bana lo (keyless). Decryption bilkul ulta chalta hai: ciphertext ko column-by-column likho, DecKey se columns wapas apni jagah lao, aur row-by-row read kar lo. EncKey se DecKey nikalne ka manual 3-step tareeqa exam mein bohot popular hai: (1) EncKey ke neeche 1..n index likho, (2) dono rows ko swap kar do, (3) columns ko neeche wali row (1..n) ke order mein sort kar do: upar wali row hi aapki DecKey hogi!",
        analogy: "Think of filing 5 folders in a cabinet: first you fill folders horizontally across dividers, then rearrange the 5 folders according to a secret order, and finally pull out all papers folder by folder.",
        keyPoints: [
          "Three steps: Step 1 (Write row-by-row = keyless), Step 2 (Permute columns by key = keyed), Step 3 (Read column-by-column = keyless).",
          "Worked Columnar Example (Slide 9): 'enemyattackstonightz' (4x5 table) with EncKey = (3, 1, 4, 5, 2) -> Ciphertext = 'ETTHEAKIMAOTYCNZNTSG'.",
          "Key pair (Slide 10): EncKey = (3, 1, 4, 5, 2) (source col 3 -> dest col 1) <-> DecKey = (2, 5, 1, 3, 4) (source col 2 -> dest col 1).",
          "DecKey Derivation Example (Slide 11): EncKey = (2, 6, 3, 1, 4, 7, 5) -> Add index -> Swap -> Sort -> DecKey = (4, 1, 3, 5, 7, 2, 6).",
          "Pseudocode (Slide 11): index <- 1; while (index <= Column) { DecKey[EncKey[index]] <- index; index <- index + 1; } return DecKey."
        ],
        mechanism: {
          title: "Manual 3-Step DecKey Derivation for EncKey = (2, 6, 3, 1, 4, 7, 5)",
          steps: [
            "Step 1 (Add index): Write EncKey on top [2, 6, 3, 1, 4, 7, 5] and indices 1..7 underneath [1, 2, 3, 4, 5, 6, 7].",
            "Step 2 (Swap rows): Move indices to top [1, 2, 3, 4, 5, 6, 7] and EncKey to bottom [2, 6, 3, 1, 4, 7, 5].",
            "Step 3 (Sort pairs by bottom row ascending 1..7): (4,1), (1,2), (3,3), (5,4), (7,5), (2,6), (6,7) -> top row gives DecKey = [4, 1, 3, 5, 7, 2, 6]."
          ]
        },
        examTip: "Double-check your DecKey in 5 seconds: verify DecKey[EncKey[i]] == i for every position i (e.g., EncKey[1]=2, so DecKey[2] MUST be 1).",
        commonMistakes: "Forgetting which steps are keyless (Steps 1 and 3) vs. keyed (Step 2), or using EncKey directly during decryption without inverting it."
      },
      {
        id: "L4-4",
        title: "Double Transposition Ciphers",
        slideRefs: "Lecture 4, Slide 12",
        definition: "A double transposition cipher strengthens single columnar transposition by applying the columnar transposition process twice in succession: the first pass transforms plaintext into an intermediate middle-text, and the second pass transforms the middle-text into the final ciphertext. Decryption applies the reverse columnar transposition twice (Ciphertext -> Middle-text -> Plaintext).",
        romanUrdu: "Single columnar transposition mein columns ka pattern kuch had tak analyze kiya ja sakta hai. Isay zyada secure banane ke liye Double Transposition use hota hai, jismein wahi 3-step columnar process do martaba lagaya jata hai: pehli baar plaintext se 'Middle-text' banta hai, aur phir us Middle-text par dobara write row-by-row, permute columns, read column-by-column laga kar final Ciphertext banaya jata hai. Bob decryption ke liye do baar ulta process chala kar pehle Middle-text aur phir original Plaintext wapas hasil karta hai.",
        analogy: "Shuffling a deck of cards thoroughly once and then feeding the already-shuffled deck through a second full shuffle destroys positional patterns far more effectively than one pass.",
        keyPoints: [
          "Encryption pipeline: Plaintext -> [Write row-by-row -> Permute cols -> Read col-by-col] -> Middle-text -> [Write row-by-row -> Permute cols -> Read col-by-col] -> Ciphertext.",
          "Decryption pipeline: Ciphertext -> [Write col-by-col -> Inverse permute cols -> Read row-by-row] -> Middle-text -> [repeat] -> Plaintext.",
          "Lecture Example (Slide 12): Plaintext 'enemyattackstonightz' -> Middle-text 'ettheakimaotycnzntsg' -> Second pass with key (3, 1, 4, 5, 2) gives mathematically exact Ciphertext 'TIYTEAOZHMCSEANGTKTN'.",
          "Source Discrepancy Note (Slide 12): Forouzan's figure on Slide 12 prints 'TIYTEAOZHMCSEANGYKTN' (17th character 'Y' instead of 'T'), which introduces an extra 'Y' and drops a 'T'. Both the slide printing and verified result are documented in Tab 3."
        ],
        mechanism: {
          title: "Second Pass Grid on Middle-Text 'ettheakimaotycnzntsg'",
          table: {
            headers: ["Col 1 (EAOZ)", "Col 2 (TKTN)", "Col 3 (TIYT)", "Col 4 (HMCS)", "Col 5 (EANG)"],
            rows: [
              ["e", "t", "t", "h", "e"],
              ["a", "k", "i", "m", "a"],
              ["o", "t", "y", "c", "n"],
              ["z", "n", "t", "s", "g"]
            ]
          }
        },
        examTip: "Always label the output of the first transposition clearly as 'Middle-text' in diagrams and worked exam answers.",
        commonMistakes: "Forgetting to feed the Middle-text row-by-row into the second table (and accidentally keeping it in columns)."
      }
    ]
  }
];

// Lectures 5 to 7 for CEN-451 Theory & Notes
const THEORY_PART_2 = [
  {
    id: "lec-05",
    number: "Lecture 5",
    title: "Mathematics of Cryptography",
    sourceFile: "99-CryptoMaths-16092026-095742am.pptx",
    slideCount: 58,
    overview: "Provides the number-theoretic and linear-algebraic foundation required for classical and modern cryptography: integer division, GCD, Euclidean and Extended Euclidean algorithms, modular arithmetic in Z_n, mod properties, congruence, multiplicative inverses, and residue matrices.",
    topics: [
      {
        id: "L5-1",
        title: "Set of Integers and Cryptographic Division Relation",
        slideRefs: "Lecture 5, Slides 2-8",
        definition: "The set of integers Z = {..., -2, -1, 0, 1, 2, ...} is closed under addition, subtraction, and multiplication. Dividing an integer dividend a by a divisor n yields a quotient q and remainder r satisfying a = q x n + r. In cryptography, we impose two restrictions: n > 0 and r >= 0 (with 0 <= r < n). When a is negative and a calculator produces negative q and r, we enforce a non-negative remainder by decrementing q by 1 and adding n to r.",
        romanUrdu: "Cryptography ki poori math set of integers Z par khari hai. Jab hum a ko n se divide karte hain toh relation banta hai a = q * n + r (jahan q quotient aur r remainder hai). Cryptography mein hum hamesha shart lagate hain ke divisor n positive ho (n > 0) aur remainder r kabhi negative na ho (0 <= r < n). Agar a negative ho (maslan -255 / 11), toh calculator q = -23 aur r = -2 de deta hai. Remainder ko non-negative banane ke liye hum q ko 1 kam kar dete hain (-24) aur r mein n add kar dete hain (-2 + 11 = 9), toh -255 = (-24 * 11) + 9 ban jata hai!",
        analogy: "Think of owing 255 rupees in 11-rupee bills: instead of saying you paid 23 bills and still owe 2 rupees (remainder -2), cryptographic division says you hand over 24 bills (q = -24) and get 9 rupees change back (r = +9).",
        keyPoints: [
          "Three closed binary operations on Z: addition (+), subtraction (-), multiplication (x).",
          "Division relation: a = q x n + r, with cryptographic restrictions n > 0 and 0 <= r < n.",
          "Positive example (Slide 6): 255 = 23 x 11 + 2 (q = 23, r = 2).",
          "Negative example (Slide 8): -255 = (-23 x 11) + (-2) adjusted to -255 = (-24 x 11) + 9 (q = -24, r = 9).",
          "Source Note (Slides 7-8): Slide 7 omits writing r < n explicitly, and Slide 8 says r needs to be 'positive' instead of 'non-negative' (if r = 0 already, do NOT decrement q and add n)."
        ],
        mechanism: {
          title: "Adjusting Negative Remainders",
          steps: [
            "Step 1: Perform standard integer division of negative a by positive n to get negative r (e.g., -255 / 11 -> q = -23, r = -2).",
            "Step 2: If r = 0, stop (remainder is already non-negative).",
            "Step 3: If r < 0, set q_new = q - 1 and r_new = r + n (so q_new = -24, r_new = -2 + 11 = 9).",
            "Step 4: Verify q_new x n + r_new = a: (-24)(11) + 9 = -264 + 9 = -255."
          ]
        },
        examTip: "Whenever you see a negative number before 'mod n' in decryption (like (0 - 15) mod 26), keep adding n until the result lands in {0, 1, ..., n-1}.",
        commonMistakes: "Decrementing q and adding n even when a is an exact negative multiple of n (e.g., -22 mod 11 = 0, NOT 11)."
      },
      {
        id: "L5-2",
        title: "Divisibility, GCD, Euclidean Algorithm, and Extended Euclidean Algorithm",
        slideRefs: "Lecture 5, Slides 9-19",
        definition: "The Greatest Common Divisor gcd(a, b) of two positive integers is the largest positive integer that divides both. Two integers are relatively prime (coprime) if gcd(a, b) = 1. The Euclidean Algorithm computes gcd(a, b) iteratively using two identities: gcd(a, 0) = a and gcd(a, b) = gcd(b, r) where r = a mod b. The Extended Euclidean Algorithm (EEA) simultaneously finds gcd(a, b) and Bezout integers s and t satisfying s x a + t x b = gcd(a, b).",
        romanUrdu: "Do numbers ka Greatest Common Divisor (GCD) woh sab se bara number hai jo dono ko poora divide kar de. Agar gcd(a, b) = 1 ho (maslan 7 aur 20), toh unhein 'relatively prime' kehte hain: aur cryptography mein keys valid hone ke liye yahi condition bar-bar aati hai. Euclidean Algorithm bina prime factorization kiye do rules se tez tareen GCD nikalta hai: gcd(a, 0) = a, aur gcd(a, b) = gcd(b, a mod b). Extended Euclidean Algorithm (EEA) ek kadam aage ja kar GCD ke sath do numbers s aur t bhi nikalta hai jinke liye s*a + t*b = gcd(a, b) hota hai: yahi algorithm RSA aur Multiplicative cipher mein modular inverse nikalne ke kaam aata hai.",
        analogy: "Euclidean Algorithm is like tiling a rectangular floor (a x b) with the largest possible square tiles: you repeatedly cut off squares of the smaller side until no remainder strip is left, and the final square size is the GCD.",
        keyPoints: [
          "Euclidean identities: gcd(a, 0) = a; gcd(a, b) = gcd(b, a mod b).",
          "Worked Euclidean examples: gcd(36, 10) = 2; gcd(2740, 1760) = 20; gcd(25, 60) = 5 (note: when a < b, first iteration has q = 0 and automatically swaps r1 and r2).",
          "Relatively prime: gcd(a, b) = 1 (no common divisor other than 1; e.g., 7 and 20).",
          "Extended Euclidean identity: s x a + t x b = gcd(a, b).",
          "EEA initialization: r1 = a, r2 = b; s1 = 1, s2 = 0; t1 = 0, t2 = 1. Update each row: q = floor(r1/r2), r = r1 - q*r2, s = s1 - q*s2, t = t1 - q*t2; shift left until r2 = 0. Final result: gcd = r1, s = s1, t = t1.",
          "Worked EEA examples: (161, 28) -> gcd=7, s=-1, t=6; (17, 0) -> gcd=17, s=1, t=0; (0, 45) -> gcd=45, s=0, t=1."
        ],
        mechanism: {
          title: "EEA Initialization and Shift Update Rule",
          table: {
            headers: ["Variable", "Initial Column 1", "Initial Column 2", "Row Update Formula", "Final Output (when r2 = 0)"],
            rows: [
              ["r (remainder)", "r1 = a", "r2 = b", "r = r1 - q x r2", "gcd(a, b) = r1"],
              ["s (coeff of a)", "s1 = 1", "s2 = 0", "s = s1 - q x s2", "s = s1"],
              ["t (coeff of b)", "t1 = 0", "t2 = 1", "t = t1 - q x t2", "t = t1"]
            ]
          }
        },
        examTip: "Always plug your final s and t back into s*a + t*b = gcd(a, b) at the end of an EEA exam table to confirm zero arithmetic errors.",
        commonMistakes: "Swapping the initial values of (s1, s2) = (1, 0) and (t1, t2) = (0, 1), or reading s2/t2 instead of s1/t1 on the final stopping row."
      },
      {
        id: "L5-3",
        title: "Modular Arithmetic, Set of Residues Z_n, and Properties of Mod",
        slideRefs: "Lecture 5, Slides 20-32",
        definition: "The modulo operator (a mod n = r) discards the quotient q from integer division and returns the non-negative remainder r (the residue) for positive modulus n. Its outputs form the set of least residues modulo n: Z_n = {0, 1, 2, ..., n - 1}. Modular addition, subtraction, and multiplication obey three distributive properties that allow operands to be reduced modulo n before computing, preventing integer overflow on large cryptographic numbers.",
        romanUrdu: "Modular arithmetic mein humein division ke quotient q se koi gharz nahi hoti, sirf remainder r chahiye hota hai: a mod n = r. Kisi bhi modulus n ke liye result hamesha 0 se n-1 tak aata hai, is set ko Z_n (set of least residues) kehte hain. Cryptography mein numbers bohot bare hote hain (jaise RSA mein 1024-bit integers). Agar hum do bare numbers ko pehle multiply karein toh computer overflow ho jaye, is liye Mod Properties use hoti hain: pehle dono operands ka alag alag mod n le kar unhein chota kar lo, phir add/subtract/multiply kar ke dobara mod n le lo!",
        analogy: "A 12-hour analog clock works in Z_12 (0 to 11): 10 o'clock plus 5 hours equals (10 + 5) mod 12 = 3 o'clock.",
        keyPoints: [
          "Set of least residues: Z_n = {0, 1, 2, ..., n - 1} (e.g., Z_2 = {0,1}, Z_6 = {0..5}, Z_11 = {0..10}).",
          "Three Mod Properties (Slide 28): (1) (a + b) mod n = [(a mod n) + (b mod n)] mod n; (2) (a - b) mod n = [(a mod n) - (b mod n)] mod n; (3) (a x b) mod n = [(a mod n) x (b mod n)] mod n.",
          "Power rule (Slide 32): 10^n mod x = ((10 mod x)^n) mod x (note: instructor explicitly annotated the outer 'mod x' onto Forouzan's figure).",
          "Homework solutions (Slide 27): (17 + 27) mod 14 = 2; (12 - 43) mod 13 = -31 mod 13 = 8; (123 x -10) mod 19 = -1230 mod 19 = 5.",
          "Source Discrepancy Note (Slide 31): Parts (b) and (c) of Slide 31 print 'mod 16' by mistake instead of 'mod 11' (the numbers 8, 9 and answers 10, 6 belong strictly to mod 11)."
        ],
        mechanism: {
          title: "Pre-Reducing Large Numbers with Mod Properties (Slide 31, Corrected to mod 11)",
          steps: [
            "Compute residues first: 1,723,345 mod 11 = 8 and 2,124,945 mod 11 = 9.",
            "Addition: (8 + 9) mod 11 = 17 mod 11 = 6.",
            "Subtraction: (8 - 9) mod 11 = -1 mod 11 = 10.",
            "Multiplication: (8 x 9) mod 11 = 72 mod 11 = 6."
          ]
        },
        examTip: "Never forget the OUTER 'mod n' when applying the three mod properties: e.g., (8 + 9) = 17 still exceeds 11 and must be reduced again.",
        commonMistakes: "Forgetting the outer 'mod n' on powers or products, or trusting Slide 31's misprinted 'mod 16' in parts (b) and (c)."
      },
      {
        id: "L5-4",
        title: "Congruence and Multiplicative Inverses in Z_n",
        slideRefs: "Lecture 5, Slides 33-46",
        definition: "Two integers a and b are congruent modulo n, written a ≡ b (mod n), when they leave the same remainder upon division by n (equivalently, n divides a - b). While equality (=) is one-to-one, modular reduction to Z_n is many-to-one (infinite integers in Z share one residue class). In Z_n, two numbers a and b are multiplicative inverses of each other if a x b ≡ 1 (mod n). An integer b has a multiplicative inverse in Z_n if and only if gcd(n, b) = 1, and it is computed using the Extended Euclidean Algorithm as t mod n.",
        romanUrdu: "Cryptography mein normal equality (=) ke bajaye Congruence (≡) use hota hai kyunke infinite integers (maslan -8, 2, 12, 22) mod 10 lene par sab ek hi residue '2' par map hote hain (many-to-one). Multiplicative inverse encryption aur decryption ko jorne ka pul hai: agar encryption key b hai toh decryption key uska inverse b^-1 hogi takay b * b^-1 ≡ 1 (mod n). Yaad rakhein har number ka inverse exist nahi karta! Inverse sirf tab exist karta hai jab gcd(n, b) = 1 ho. Agar modulus prime ho (jaise Z_11), toh 0 ke ilawa har number (1 se 10 tak) ka inverse exist karta hai. Inverse nikalne ke liye EEA table mein sirf r aur t columns chalate hain (s ki zaroorat nahi), aur aakhri t1 ko mod n mein map kar dete hain.",
        analogy: "On a 10-hour clock (Z_10), jumping forward by steps of 3 visits every hour and hits 1 after 7 jumps (3 x 7 = 21 ≡ 1 mod 10), so 7 is the inverse of 3. Jumping by steps of 2 only hits even hours and can NEVER land on 1, so 2 has no inverse in Z_10.",
        keyPoints: [
          "Congruence examples (Slides 35-36): -8 ≡ 2 ≡ 12 ≡ 22 (mod 10); 3 ≡ 8 ≡ 13 (mod 5).",
          "Inverse existence theorem: b^-1 exists in Z_n iff gcd(n, b) = 1. (Note: Slide 39 bullet 2 writes non-standard 'gcd(n, a) ≡ 1 (mod n)'; standard notation is gcd(n, a) = 1.)",
          "In composite Z_10 (Slide 40): only 3 pairs (1,1), (3,7), (9,9) exist; {0,2,4,5,6,8} have no inverse.",
          "In prime Z_11 (Slide 41): ALL non-zero elements 1..10 have inverses: (1,1), (2,6), (3,4), (5,9), (7,8), (10,10).",
          "EEA for Multiplicative Inverse (r1 = n, r2 = b, t1 = 0, t2 = 1): when r1 = 1, b^-1 = t1 mod n. Worked examples: 11^-1 in Z_26 = -7 ≡ 19; 23^-1 in Z_100 = -13 ≡ 87; 12 in Z_26 has no inverse (gcd = 2).",
          "Source Discrepancy Note (Slide 45): Row 2 of the EEA table for 23 in Z_100 misprints t = 19 instead of t = 1 - 2(-4) = 9 (Row 3 correctly uses 9, so final inverse 87 is correct)."
        ],
        mechanism: {
          title: "EEA Shortcut for Modular Multiplicative Inverse (n, b)",
          steps: [
            "Step 1: Set r1 = n (the modulus!), r2 = b (the number to invert), t1 = 0, t2 = 1.",
            "Step 2: While r2 > 0: compute q = floor(r1 / r2), r = r1 - q*r2, t = t1 - q*t2; then shift (r1, r2) <- (r2, r) and (t1, t2) <- (t2, t).",
            "Step 3: If final r1 != 1, NO inverse exists. If r1 == 1, return (t1 mod n): add n if t1 is negative.",
            "Step 4: Always verify (b x inverse) mod n == 1."
          ]
        },
        examTip: "Always put the MODULUS n in r1 and the key b in r2! Then your inverse is ALWAYS t1 (adjusted mod n), so you never waste time computing the s column.",
        commonMistakes: "Forgetting to add n when t1 comes out negative (e.g., stopping at -7 instead of -7 + 26 = 19), or claiming 0 has a multiplicative inverse."
      },
      {
        id: "L5-5",
        title: "Matrices, Determinants, and Residue Matrix Inverses in Z_n",
        slideRefs: "Lecture 5, Slides 47-57",
        definition: "A matrix A of dimension l x m is a rectangular array of elements a_ij. Cryptographic algorithms such as the Hill cipher operate on residue matrices whose entries belong to Z_n (especially Z_26). The determinant det(A) is defined only for square (m x m) matrices and is computed recursively via cofactor expansion. A square residue matrix A has a multiplicative inverse A^-1 in Z_n (satisfying A^-1 A = A A^-1 = I mod n) if and only if det(A) has a multiplicative inverse in Z_n, i.e., gcd(det(A), n) = 1.",
        romanUrdu: "Hill cipher aur AES mein matrices buniyadi role ada karti hain. Matrix multiplication ke liye pehli matrix ke columns doosri matrix ki rows ke barabar hone chahiye (l x k multiplied by k x m gives l x m). Determinant aur Multiplicative Inverse sirf SQUARE matrices ke liye exist karte hain. Cryptography mein hum residue matrices use karte hain jinke saare elements Z_n (maslan Z_26) mein hote hain. Ek residue matrix A ka inverse Z_n mein sirf tab exist karta hai jab uske determinant ka bhi Z_n mein multiplicative inverse ho: yaani gcd(det(A), n) = 1. Aur yaad rakhein: det(A) * det(A^-1) ≡ 1 (mod n).",
        analogy: "A matrix inverse in Z_26 is like an 'undo' matrix for a linear scrambling machine: if det(A) shares a factor with 26 (is even or divisible by 13), the machine squashes multiple plaintexts together and cannot be reversed.",
        keyPoints: [
          "Matrix types (Slide 49): Row matrix (1 x m), Column matrix (l x 1), Square matrix (m x m), Zero matrix (0), Identity matrix (I).",
          "2x2 Determinant (Slide 54): det([[a11, a12], [a21, a22]]) = a11*a22 - a12*a21 (example: 5*4 - 2*3 = 14).",
          "Residue Matrix Invertibility (Slide 56): Exists iff gcd(det(A), n) = 1.",
          "4x4 Residue Matrix Example in Z_26 (Slide 57): det(A) = 21 (since 229 mod 26 = 21), det(A^-1) = 5, and 21 x 5 = 105 ≡ 1 (mod 26), A^-1 A ≡ I_4 (mod 26).",
          "Source Discrepancy Notes: (1) Slide 50 matrix subtraction D = A - B misprints d_23 = 10 instead of 10 - 20 = -10. (2) Slide 55 3x3 determinant miscomputes the second 2x2 minor det([[3,-4],[2,6]]) as 24 instead of 18 - (-8) = 26, producing -25 instead of the true determinant -29."
        ],
        mechanism: {
          title: "2x2 Matrix Inverse Formula Modulo 26 (Used in Hill Cipher)",
          steps: [
            "Step 1: Compute d = (a11*a22 - a12*a21) mod 26.",
            "Step 2: Check gcd(d, 26) = 1; find d^-1 mod 26 using EEA or the Z_26* table.",
            "Step 3: Form the adjugate matrix: swap main diagonal (a11 <-> a22) and negate off-diagonal (-a12, -a21).",
            "Step 4: Multiply every entry by d^-1 and reduce modulo 26: A^-1 = d^-1 * [[a22, -a12], [-a21, a11]] mod 26."
          ]
        },
        examTip: "In 3x3 cofactor expansion along Row 1, never forget the alternating signs (+, -, +) AND watch double negatives inside each 2x2 minor (subtracting a negative number ADDS it).",
        commonMistakes: "Forgetting the minus sign in a11*a22 - a12*a21 when a12 or a21 is negative (the exact bug that caused Slide 55's 24 vs. 26 error!)."
      }
    ]
  },
  {
    id: "lec-06",
    number: "Lecture 6",
    title: "Data Encryption Standard (S-DES, DES, and Multiple-DES)",
    sourceFile: "DES-28092026-025637pm.pptx",
    slideCount: 43,
    overview: "Presents the complete bit-level architecture of Simplified DES (S-DES), the full 16-round DES Feistel cipher, the Avalanche Effect on plaintext and key perturbations, DES key-size and S-box cryptanalysis concerns, brute-force benchmarks, and Multiple DES (Double-DES, Meet-in-the-Middle, and 2-Key/3-Key Triple-DES).",
    topics: [
      {
        id: "L6-1",
        title: "DES and S-DES Overview",
        slideRefs: "Lecture 6, Slides 2-4",
        definition: "The Data Encryption Standard (DES) is a modern symmetric-key Feistel block cipher published by NIST that was the most widely used encryption standard until AES replaced it in 2001, later extended as Triple DES (3DES). Simplified DES (S-DES) is a pedagogical cipher designed with the exact same structural principles as DES but dramatically smaller parameters: an 8-bit plaintext/ciphertext block and a 10-bit shared secret key.",
        romanUrdu: "2001 mein AES aane se pehle DES (Data Encryption Standard) duniya ka sab se mashhoor symmetric block cipher tha jo NIST ne publish kiya tha. Kyunke asli DES 64-bit blocks aur 16 rounds par kaam karta hai (haath se solve karna bohot lamba ho jata hai), is liye students ko DES ka poora structure samjhane ke liye S-DES (Simplified DES) padhaya jata hai. S-DES mein block size sirf 8 bits, key 10 bits, aur sirf 2 rounds hote hain, lekin andar ka har mechanism (IP, expansion, XOR, S-boxes, P-permutation, switch, IP^-1) bilkul DES jaisa hai.",
        analogy: "S-DES is to DES what a transparent desktop model engine is to a full V8 car engine: smaller parts so you can trace every single piston stroke by hand, while operating on the exact same mechanical principle.",
        keyPoints: [
          "DES publisher: NIST (National Institute of Standards and Technology); superseded by AES in 2001.",
          "S-DES parameters: 8-bit plaintext block, 8-bit ciphertext block, 10-bit shared key, two 8-bit subkeys (K1, K2), 2 Feistel rounds.",
          "DES parameters: 64-bit plaintext/ciphertext block, 56-bit effective key (from 64-bit input via PC-1), sixteen 48-bit subkeys (K1..K16), 16 Feistel rounds."
        ],
        mechanism: {
          title: "Parameter Comparison Snapshot (S-DES vs. Full DES)",
          table: {
            headers: ["Parameter", "S-DES", "Full DES"],
            rows: [
              ["Block Size", "8 bits", "64 bits"],
              ["Key Size", "10 bits (2^10 = 1024 keys)", "56 effective bits (2^56 ≈ 7.2 x 10^16 keys)"],
              ["Subkeys Generated", "2 subkeys of 8 bits each", "16 subkeys of 48 bits each"],
              ["Number of Rounds", "2 rounds (IP -> f_K1 -> SW -> f_K2 -> IP^-1)", "16 rounds (IP -> 16 rounds -> 32-bit Swap -> IP^-1)"]
            ]
          }
        },
        examTip: "Never mix up S-DES (8-bit block, 10-bit key, 2 rounds) with full DES (64-bit block, 56-bit key, 16 rounds).",
        commonMistakes: "Stating that S-DES uses an 8-bit master key; the master key is 10 bits, while the two generated subkeys K1 and K2 are 8 bits each."
      },
      {
        id: "L6-2",
        title: "Simplified DES (S-DES): Key Generation, Function f_K, S-Boxes, and Analysis",
        slideRefs: "Lecture 6, Slides 5-23",
        definition: "S-DES encryption composes five functions: Ciphertext = IP^-1(f_K2(SW(f_K1(IP(Plaintext))))), while decryption uses the identical pipeline with subkeys reversed: Plaintext = IP^-1(f_K1(SW(f_K2(IP(Ciphertext))))). Key generation derives two 8-bit subkeys from the 10-bit key via P10, separate 5-bit circular left shifts (LS-1 for K1, additional LS-2 for K2), and P8 compression. Inside each round, f_K(L, R) = (L XOR F(R, SK), R), where F expands 4-bit R to 8 bits via E/P, XORs with 8-bit SK, substitutes via 4-bit-to-2-bit S-boxes S0 and S1 (outer bits 1 & 4 select row, inner bits 2 & 3 select column), and permutes via P4.",
        romanUrdu: "S-DES ke do main hisse hain: Key Generation aur Encryption/Decryption. Key generation mein 10-bit key ko P10 se permute kar ke do 5-bit halves mein todein, har half par 1-bit circular left shift (LS-1) laga kar P8 se 8-bit K1 nikal lein; phir unhi LS-1 halves par 2-bit circular left shift (LS-2) laga kar P8 se 8-bit K2 nikal lein. Encryption mein 8-bit plaintext par IP lagayein, phir L aur R (4-4 bits) banayein. Function f_K sirf LEFT half L ko badalta hai (L XOR F(R, K1)) aur R wahi rehta hai! Function F ke andar R ko E/P se 8 bits banate hain, K1 se XOR karte hain, pehle 4 bits S0 aur aakhri 4 bits S1 mein bhejte hain (1st aur 4th bit = ROW, 2nd aur 3rd bit = COLUMN), aur 4-bit output par P4 lagate hain. Phir SW (Switch) dono halves ko swap kar deta hai takay doosre f_K (K2 ke sath) mein doosra half encrypt ho sake. Aakhir mein IP^-1 lagta hai. S-DES ki key sirf 10-bit hai (2^10 = 1024 keys), is liye brute-force se foran toot jata hai.",
        analogy: "Think of a two-pass laundry mixer: Round 1 washes the left half using the right half as the recipe, Switch swaps the two halves, and Round 2 washes the other half using the freshly mixed half.",
        keyPoints: [
          "All S-DES fixed tables: P10=[3,5,2,7,4,10,1,9,8,6]; P8=[6,3,7,4,8,5,10,9]; IP=[2,6,3,1,4,8,5,7]; IP^-1=[4,1,3,5,7,2,8,6]; E/P=[4,1,2,3,2,3,4,1]; P4=[2,4,3,1].",
          "S-box indexing rule: For 4 input bits (b1 b2 b3 b4), Row = (b1 b4)_2 and Column = (b2 b3)_2 -> 2-bit binary output.",
          "Switch (SW) purpose (Slide 21): Because f_K alters ONLY the leftmost 4 bits, SW interchanges left and right halves so the second f_K alters the other 4 bits.",
          "Decryption symmetry (Slides 6 & 8): Uses IP FIRST and IP^-1 LAST: only K1 and K2 swap order (K2 first, K1 second)!",
          "Brute-force analysis (Slide 23): 2^10 = 1024 possible keys: trivially breakable by exhaustive search."
        ],
        mechanism: {
          title: "S-DES Complete Stage Pipeline",
          steps: [
            "Key Schedule: 10-bit Key -> P10 -> split (5,5) -> LS-1 -> P8 -> K1; continue from LS-1 output -> LS-2 -> P8 -> K2.",
            "Encryption: 8-bit PT -> IP -> (L0, R0) -> f_K1 -> (L0 XOR F(R0, K1), R0) -> SW -> (R0, L1) -> f_K2 -> (R0 XOR F(L1, K2), L1) -> IP^-1 -> 8-bit CT.",
            "Decryption: 8-bit CT -> IP -> f_K2 -> SW -> f_K1 -> IP^-1 -> 8-bit PT."
          ]
        },
        examTip: "Memorize the S-box bit-picking rule ('outer bits = row, inner bits = column') and remember that LS-2 operates on the OUTPUT of LS-1 (cumulative 3-bit shift from P10).",
        commonMistakes: "Using the first two bits as row and last two as column (WRONG!), forgetting that f_K leaves R unchanged, or applying IP^-1 first during decryption instead of IP.",
        checkpoint: {
          question: "In S-DES, if the 4-bit input to S0 is 1010, which row and column of S0 are selected, and what is the 2-bit binary output?",
          answer: "Outer bits (1st and 4th) = 10 = Row 2. Inner bits (2nd and 3rd) = 01 = Column 1. Looking up S0[2][1] gives decimal 2 = binary 10."
        }
      },
      {
        id: "L6-3",
        title: "Full DES Structure, 16 Rounds, Key Schedule, and Decryption",
        slideRefs: "Lecture 6, Slides 24-30",
        definition: "Full DES encrypts a 64-bit plaintext block using a 56-bit effective key (derived from a 64-bit key input via Permuted Choice 1) in four phases: (1) Initial Permutation (IP) on the 64-bit plaintext; (2) 16 identical Feistel rounds performing substitution and permutation using 48-bit round subkeys K1..K16 generated via circular left shifts and Permuted Choice 2 (PC-2); (3) a 32-bit Swap of the left and right halves to form a pre-output; (4) Inverse Initial Permutation (IP^-1) producing 64-bit ciphertext. Decryption executes the exact same algorithm with subkeys applied in reverse order (K16 down to K1).",
        romanUrdu: "Full DES 64-bit plaintext block aur 56-bit key leta hai (diagram mein 64-bit key PC-1 se guzar kar 56 bits ban jati hai kyunke 8 parity bits drop ho jate hain). Iske 4 phases hain: (1) 64-bit Initial Permutation (IP), (2) 16 Feistel rounds jin mein har round ko 48-bit subkey K_i milti hai (jo 56-bit key par circular left shifts aur PC-2 permutation laga kar banti hai), (3) 16th round ke baad 32-bit Swap, aur (4) Inverse Initial Permutation (IP^-1). Exam ka ek favorite sawal hai: 'DES mein 16 rounds kyun hote hain?' Jawab: 12 rounds data aur key ko mukammal scramble karne ke liye minimum zaroori thay, aur baqi 4 rounds safety margin ke taur par add kiye gaye takay ciphertext ka plaintext ya key ke sath koi correlation na rahe.",
        analogy: "DES is a 16-stage industrial blender where each stage feeds a fresh 48-bit slice of the shifted secret key into the mix, and running the exact same blender with keys fed in reverse (K16 -> K1) unmixes the block back to the original plaintext.",
        keyPoints: [
          "Four DES processing phases (Slide 25): (1) IP on 64-bit plaintext, (2) 16 rounds of substitution & permutation, (3) 32-bit left/right half swap (pre-output), (4) IP^-1.",
          "Key schedule (Slides 28-29): 64-bit key -> PC-1 -> 56-bit key -> repeated Left Circular Shifts + PC-2 -> sixteen 48-bit subkeys K1..K16. Same PC-2 permutation is used each round; distinct subkeys arise from the repeated circular left shifts.",
          "Why 16 rounds? (Slide 27): Goal is complete scrambling so every ciphertext bit depends on every plaintext bit and every key bit (zero correlation). Minimum 12 rounds needed; 4 extra rounds provide a safety margin.",
          "Source Discrepancy Note (Slide 30): Slide 30(b) states 'Additionally, the initial and final permutations are reversed' in DES decryption. This is technically inaccurate: decryption STILL applies IP first (cancelling encryption's IP^-1) and IP^-1 last (cancelling encryption's IP), just as S-DES Slides 6 & 8 correctly show. Only the subkey order (K16..K1) is reversed."
        ],
        mechanism: {
          title: "DES 4-Phase Architecture (Stallings Fig 3.4, Slide 29)",
          steps: [
            "Phase 1: 64-bit Plaintext -> Initial Permutation (IP) -> 64 bits split into L0 (32) and R0 (32).",
            "Phase 2: 16 Feistel Rounds (Round 1..16). Key path: 64-bit Key -> PC-1 (56 bits) -> Left Circular Shift -> PC-2 -> 48-bit K_i fed into Round i.",
            "Phase 3: After Round 16, apply 32-bit Swap (interchanging L16 and R16) to produce the 64-bit pre-output.",
            "Phase 4: Apply Inverse Initial Permutation (IP^-1) to produce 64-bit Ciphertext."
          ]
        },
        examTip: "Memorize the exact 'Why 16 rounds?' answer (minimum 12 rounds to eliminate correlation + 4 rounds safety margin) and the bit widths (64-bit block, 56-bit key after PC-1, 48-bit subkeys after PC-2).",
        commonMistakes: "Stating that DES uses a 64-bit effective key (only 56 bits are effective key bits) or repeating Slide 30's inaccurate claim that IP and IP^-1 swap places during decryption."
      },
      {
        id: "L6-4",
        title: "The Avalanche Effect in DES",
        slideRefs: "Lecture 6, Slides 31-34",
        definition: "The avalanche effect is a desirable cryptographic property stating that a small change (even a single bit) in either the plaintext or the key must produce a significant change (approximately half of all output bits) in the ciphertext. Without a strong avalanche effect, an attacker could exploit small localized output differences to drastically shrink the plaintext or key search space.",
        romanUrdu: "Avalanche effect ka matlab hai ke agar aap plaintext ya key mein sirf EK bit bhi change karein, toh ciphertext ke taqreeban aadhe (50%) bits badal jane chahiye! Yeh property is liye behad zaroori hai ke agar 1-bit change se ciphertext mein sirf 1-2 bits badlein, toh cryptanalyst aasaani se plaintext ya key space ko chota kar ke attack kar sakta hai. DES ke hex example mein (PT = 02468aceeca86420, Key = 0f1571c947d9e859 -> CT = da02ce3a89ecac3b) jab sirf 4th plaintext bit flip ki gayi toh 3 rounds mein hi 18 bits aur aakhir mein 32/64 bits (exact 50%) badal gaye! Aur jab key ki 4th bit flip ki gayi toh aakhir mein 30/64 bits badal gaye.",
        analogy: "Just like a single small pebble can trigger a massive mountain avalanche affecting the entire slope, flipping one input bit cascades through DES S-boxes and permutations to flip half the ciphertext.",
        keyPoints: [
          "Reference DES Hex Vector (Slide 31): Plaintext = 02468aceeca86420, Key = 0f1571c947d9e859 -> Ciphertext = da02ce3a89ecac3b.",
          "Plaintext 1-bit flip (Slide 33, bit 4 flipped: 0246... -> 1246...): Round 1 = 1 bit diff, Round 2 = 5, Round 3 = 18, Round 4 = 34, Final after IP^-1 = 32 out of 64 bits differ (exact 50%).",
          "Key 1-bit flip (Slide 34, bit 4 flipped: 0f15... -> 1f15...): Round 1 = 3 bits diff, Round 2 = 11, Round 3 = 25, Final after IP^-1 = 30 out of 64 bits differ (~47%).",
          "Why desirable (Slide 32): Prevents attackers from using small ciphertext differences to narrow down the plaintext or key search space.",
          "Source Discrepancy Note (Slide 34): Round 13 of the altered-key trace prints a 15-character hex string '6d208dbb9bdeeaa' missing the 'b' at position 9; true 16-char value is '6d208dbbb9bdeeaa'."
        ],
        mechanism: {
          title: "Avalanche Progression Across Early DES Rounds",
          table: {
            headers: ["Stage", "Plaintext Bit-4 Flip (delta bits)", "Key Bit-4 Flip (delta bits)"],
            rows: [
              ["Initial (IP)", "1 bit", "0 bits"],
              ["Round 1", "1 bit", "3 bits"],
              ["Round 2", "5 bits", "11 bits"],
              ["Round 3", "18 bits", "25 bits"],
              ["Round 4", "34 bits", "29 bits"],
              ["Final (after IP^-1)", "32 bits (50.0%)", "30 bits (46.9%)"]
            ]
          }
        },
        examTip: "Always answer BOTH 'What is the avalanche effect?' (1-bit change in PT or key -> ~half of ciphertext bits change) AND 'Why is it desirable?' (otherwise attackers can reduce the plaintext/key search space).",
        commonMistakes: "Mentioning only a change in plaintext and forgetting that the avalanche effect applies equally to a 1-bit change in the KEY."
      },
      {
        id: "L6-5",
        title: "DES Strength, Exhaustive Key Search, and S-Box Cryptanalysis Concerns",
        slideRefs: "Lecture 6, Slides 35-37",
        definition: "Security concerns surrounding DES fall into two areas: (1) The 56-bit key size (2^56 ≈ 7.2 x 10^16 keys), which is now vulnerable to exhaustive brute-force search using commercial off-the-shelf processors (taking ~1.125 years at 10^9 decryptions/s and only ~1 hour at 10^13 decryptions/s); and (2) The nature of the algorithm, specifically Differential and Linear cryptanalysis targeting the DES S-boxes, whose internal design criteria were never published publicly.",
        romanUrdu: "DES ki security par do bare aitraaz (concerns) hain. Pehla hai iski choti 56-bit key size: total keys 2^56 (approx 7.2 x 10^16) hain, jo aaj kal ke aam commercial processors aur GPUs se brute-force ho sakti hain (10^13 decryptions/sec par sirf 1 ghante mein!). Doosra concern algorithm ke nature aur S-boxes par hai: Differential aur Linear cryptanalysis DES ke S-boxes ki properties exploit karne ki koshish karti hain, aur kyunke S-boxes banane ke design criteria public nahi kiye gaye thay, logon ko shak tha ke kahin un mein koi chhupi hui kamzori ya backdoor na ho.",
        analogy: "A 56-bit lock was impenetrable in 1977 when lockpickers tried keys by hand, but modern massively parallel hardware can try all combinations in an afternoon.",
        keyPoints: [
          "Concern 1 (56-bit Key Size): 2^56 ≈ 7.2 x 10^16 keys; even commercial off-the-shelf (COTS) processors now threaten DES without custom hardware.",
          "Slide 36 Exhaustive Search Benchmarks (Average = half keyspace): DES 56-bit = 1.125 yr (10^9/s) / 1 hr (10^13/s); AES-128 = 5.3e21 yr / 5.3e17 yr; 3DES 168-bit = 5.8e33 yr / 5.8e29 yr; AES-192 = 9.8e40 yr / 9.8e36 yr; AES-256 = 1.8e60 yr / 1.8e56 yr.",
          "Concern 2 (Nature of Algorithm): Differential and Linear cryptanalysis focusing on unpublished S-box design criteria and discovered S-box regularities.",
          "Source Discrepancy Notes (Slide 36): Row 6 prints '2! = 4 x 10^26' (typo for 26!) and prints '6.3 x 10^6 years' at 10^13/s (factor-of-10 math error; true value is 6.3 x 10^5 years)."
        ],
        mechanism: {
          title: "Average Exhaustive Search Formula",
          steps: [
            "Total keyspace N = 2^k (for k-bit key) or 26! (for monoalphabetic permutation).",
            "Average keys tested before success = N / 2 = 2^(k-1).",
            "Average time (seconds) = (N / 2) / (decryptions per second)."
          ]
        },
        examTip: "Be ready to list BOTH DES security concerns (56-bit key size vs. Differential/Linear cryptanalysis on S-boxes) and note that 10^13 decryptions/s breaks DES in ~1 hour.",
        commonMistakes: "Copying Slide 36's typos ('2!' instead of '26!' or '6.3 x 10^6 years' instead of '6.3 x 10^5 years') in an exam calculation."
      },
      {
        id: "L6-6",
        title: "Multiple DES: Double-DES, Meet-in-the-Middle, and Triple-DES",
        slideRefs: "Lecture 6, Slides 38-42",
        definition: "To extend DES's 56-bit key length without redesigning the cipher, Multiple DES chains DES encryptions. Double-DES computes c = E_K2(E_K1(m)) and decrypts m = D_K1(D_K2(c)) expecting 112-bit security, but is broken by the Meet-in-the-Middle (MIM) attack targeting the 64-bit middle text M (reducing effort from 2^112 to ~2^57). Triple-DES (3DES) overcomes MIM using either Two-Key EDE mode c = E_K1(D_K2(E_K1(m))) (112-bit key, backward-compatible with single DES when K1 = K2) or Three-Key 3DES (168-bit key, used in applications such as Pretty Good Privacy / PGP).",
        romanUrdu: "Jab DES ki 56-bit key kamzor pad gayi toh usay strong karne ke liye Multiple DES banaya gaya. Pehle Double-DES try kiya gaya: pehle K1 se encrypt karo (Middle text M banta hai), phir K2 se encrypt karo (c = E_K2(E_K1(m))). Logon ko laga 56 x 2 = 112 bits ki security milegi, lekin Meet-in-the-Middle (MIM) attack ne isay tod diya: attacker ek known (m, c) pair le kar left side se saari 2^56 K1 keys se E_K1(m) compute kar ke table mein store karta hai, aur right side se D_K2(c) compute kar ke match dhoondhta hai: jahan M match ho gaya, wahi (K1, K2) mil gayi! Total mehnat sirf ~2^57 hoti hai (single DES se bas double). Isay solve karne ke liye Triple-DES (3DES) aaya jiski do flavors hain: 2-Key EDE (E_K1(D_K2(E_K1(m)))) jo 112-bit security deta hai aur K1 = K2 rakhne par single DES se compatible rehta hai, aur 3-Key 3DES (168-bit key, jo PGP mein use hota hai).",
        analogy: "Meet-in-the-Middle is like two friends digging a tunnel from opposite sides of a mountain: instead of one person digging 112 miles, two diggers meet halfway after 56 miles each.",
        keyPoints: [
          "Double-DES: c = E_K2(E_K1(m)), m = D_K1(D_K2(c)), produces 64-bit middle text M = E_K1(m) = D_K2(c).",
          "Meet-in-the-Middle (MIM) Attack (Known-Plaintext): Reduces Double-DES from 2^112 to O(2^57) operations and O(2^56) storage.",
          "Two-Key Triple-DES (EDE): Encryption c = E_K1(D_K2(E_K1(m))), Decryption m = D_K1(E_K2(D_K1(c))). Setting K1 = K2 reduces to single DES for backward compatibility.",
          "Three-Key Triple-DES: Uses K1, K2, K3 (168 bits); used in Pretty Good Privacy (PGP). Effective security against MIM is 112 bits (2^112).",
          "Source Discrepancy Note (Slide 41): Slide 41 writes 3-key 3DES in EEE form c = E_K3(E_K2(E_K1(m))), whereas standard NIST SP 800-67 and PGP use EDE form c = E_K3(D_K2(E_K1(m)))."
        ],
        mechanism: {
          title: "How Meet-in-the-Middle Breaks Double-DES",
          steps: [
            "Given a known plaintext-ciphertext pair (P, C), note that Middle text M satisfies M = E_K1(P) = D_K2(C).",
            "Step 1 (Forward Table): Encrypt P under all 2^56 possible keys K1 and store (M, K1) sorted by M.",
            "Step 2 (Backward Search): Decrypt C under each possible key K2; look up D_K2(C) in the table.",
            "Step 3 (Verify): Any matching pair (K1, K2) is tested on a second known pair (P2, C2) to eliminate false alarms. Total work <= 2 x 2^56 = 2^57."
          ]
        },
        examTip: "Remember WHY the middle stage of 2-Key 3DES is DECRYPTION (E-D-E) rather than encryption: it adds zero cryptanalytic weakness while making 3DES backward-compatible with single DES when K1 = K2!",
        commonMistakes: "Confusing Meet-in-the-Middle (a known-plaintext attack on Double-DES) with Man-in-the-Middle (an active network impersonation attack on Diffie-Hellman or unprotected hashes)!"
      }
    ]
  },
  {
    id: "lec-07",
    number: "Lecture 7",
    title: "Advanced Encryption Standard (AES)",
    sourceFile: "AES-05102026-034306pm-12102026-033110pm.pptx",
    slideCount: 53,
    overview: "Covers the complete design and mathematical operation of AES (Rijndael): block/key/round parameters for AES-128/192/256, column-major State matrix, non-Feistel 12-point detailed structure, SubBytes (16x16 S-box and Inv S-box), ShiftRows, AddRoundKey, MixColumns in GF(2^8), AES-128 Key Expansion (RotWord, SubWord, Rcon, g-function), and full worked hex traces.",
    topics: [
      {
        id: "L7-1",
        title: "AES Overview, Parameters, and Column-Major State Matrix",
        slideRefs: "Lecture 7, Slides 2-9",
        definition: "Published in 2001 to replace 3DES, the Advanced Encryption Standard (AES) is a symmetric-key non-Feistel block cipher operating on a fixed 128-bit (16-byte) plaintext block arranged as a 4 x 4 column-major square matrix of bytes called the State. AES supports three key lengths (128, 192, and 256 bits) corresponding to 10, 12, and 14 rounds respectively, while every round key is always 128 bits (4 words).",
        romanUrdu: "AES 2001 mein publish hua takay 3DES ko replace kar sake; yeh software aur hardware dono mein 3DES se kahin zyada fast aur secure hai. AES ka plaintext block size hamesha 128 bits (16 bytes) hota hai, jisay ek 4 x 4 bytes ke matrix mein rakha jata hai jise 'State' kehte hain. Sab se zaroori baat: State matrix mein bytes COLUMN-BY-COLUMN (top-to-bottom, left-to-right) bhare jate hain: yaani in_0, in_1, in_2, in_3 pehle column mein aate hain, pehli row mein nahi! AES ke 3 versions hain: AES-128 (10 rounds, 44 words expanded key), AES-192 (12 rounds, 52 words), aur AES-256 (14 rounds, 60 words). Teeno versions mein har round key hamesha 128 bits (16 bytes) ki hoti hai.",
        analogy: "Imagine packing 16 numbered tiles into a 4x4 tray vertically down Column 0, then Column 1, Column 2, and Column 3. Every round transforms that entire 4x4 tray at once before copying the final tray out vertically as ciphertext.",
        keyPoints: [
          "Published: 2001 (NIST FIPS 197); replaces 3DES; outperforms 3DES in both software and hardware.",
          "Fixed parameters across all 3 versions: Plaintext Block Size = 4 words / 16 bytes / 128 bits; Round Key Size = 4 words / 16 bytes / 128 bits.",
          "AES-128: Key = 4w/16B/128b, Rounds Nr = 10, Round Keys = 11 (K0..K10), Expanded Key = 44 words / 176 bytes.",
          "AES-192: Key = 6w/24B/192b, Rounds Nr = 12, Round Keys = 13 (K0..K12), Expanded Key = 52 words / 208 bytes.",
          "AES-256: Key = 8w/32B/256b, Rounds Nr = 14, Round Keys = 15 (K0..K14), Expanded Key = 60 words / 240 bytes.",
          "Column-major mapping (Slide 7): Byte in_k goes to State[k mod 4][floor(k / 4)].",
          "Source Note (Slide 2): Slide 2 mentions AES and 3DES 'coexist till 2030' (older textbook note; NIST SP 800-131A Rev. 2 disallowed 3DES for new encryption after Dec 31, 2023)."
        ],
        mechanism: {
          title: "AES-128, AES-192, and AES-256 Master Parameter Table (Slide 9)",
          table: {
            headers: ["Parameter", "AES-128", "AES-192", "AES-256"],
            rows: [
              ["Key Size (words / bytes / bits)", "4 / 16 / 128", "6 / 24 / 192", "8 / 32 / 256"],
              ["Plaintext Block Size (words / bytes / bits)", "4 / 16 / 128", "4 / 16 / 128", "4 / 16 / 128"],
              ["Number of Rounds (N)", "10", "12", "14"],
              ["Round Key Size (words / bytes / bits)", "4 / 16 / 128", "4 / 16 / 128", "4 / 16 / 128"],
              ["Expanded Key Size (words / bytes)", "44 / 176", "52 / 208", "60 / 240"]
            ]
          }
        },
        examTip: "Notice the exact formula for Expanded Key words: 4 x (N + 1). For N=10 -> 44 words; N=12 -> 52 words; N=14 -> 60 words. Each word is 4 bytes (32 bits).",
        commonMistakes: "Filling the 4x4 State matrix row-by-row instead of column-by-column, or thinking AES-256 uses a 256-bit block size (block size is ALWAYS 128 bits!)."
      },
      {
        id: "L7-2",
        title: "AES Detailed Structure (12 Core Properties & Direct Inverse Decryption)",
        slideRefs: "Lecture 7, Slides 10-17, 40",
        definition: "Unlike DES, AES is NOT a Feistel network: each round processes the entire 128-bit State matrix in parallel using four reversible 4x4 transformations: SubBytes, ShiftRows, MixColumns, and AddRoundKey. Both encryption and decryption begin with an initial AddRoundKey (Round 0), execute N - 1 full 4-stage rounds, and finish with a final Round N of only 3 stages (omitting MixColumns so the cipher stays cleanly reversible). Only AddRoundKey uses the secret key; the other three stages provide confusion, diffusion, and nonlinearity. Consequently, AES decryption is NOT identical to encryption and applies the inverse stages in reverse order.",
        romanUrdu: "AES aur DES mein sab se bara structural farq yeh hai ke AES Feistel structure NAHI hai: yeh har round mein aadhe block ko nahi balkay poore 128-bit State matrix ko ek sath transform karta hai. Encryption Round 0 (initial AddRoundKey) se shuru hoti hai, phir 9 full rounds chalte hain (SubBytes -> ShiftRows -> MixColumns -> AddRoundKey), aur 10th (final) round mein MixColumns nahi hota (sirf 3 stages). Sirf AddRoundKey secret key use karta hai; baqi teen stages (SubBytes, ShiftRows, MixColumns) constant hain aur confusion, diffusion aur nonlinearity paida karti hain. AES ko AddRoundKey se shuru aur khatam is liye kiya jata hai kyunke key ke baghair shuru ya aakhir mein koi aur stage lagane ka faida nahi: attacker usay asani se reverse kar sakta hai. Decryption encryption ke identical nahi hoti: us mein InvShiftRows, InvSubBytes, AddRoundKey, aur InvMixColumns use hote hain.",
        analogy: "If you put on socks, then shoes, then tie laces (Encryption), taking them off (Decryption) is NOT the same sequence: you must untie laces, remove shoes, then remove socks (reverse order of inverse operations).",
        keyPoints: [
          "Not Feistel: entire 128-bit block is transformed as a single 4x4 matrix every round.",
          "Round count structure (AES-128): Round 0 (AddRoundKey with w[0..3]) + Rounds 1..9 (4 stages each) + Round 10 (3 stages: SubBytes, ShiftRows, AddRoundKey with w[40..43]: NO MixColumns).",
          "Why cipher begins and ends with AddRoundKey (Slide 15): Any keyless stage at the very start or end could be inverted by an attacker without knowing the key, adding zero security.",
          "Alternating model (Slide 15): AES alternates XOR (AddRoundKey) with keyless scrambling (SubBytes + ShiftRows + MixColumns).",
          "Constant vs. Variable round inputs (Slide 40): S-box and MixColumns matrix are CONSTANT inputs; Round Key is the sole VARIABLE input.",
          "Direct Inverse Decryption (Slide 17): Starts with AddRoundKey(w[40..43]), then Rounds 1..9 apply InvShiftRows -> InvSubBytes -> AddRoundKey -> InvMixColumns, and Round 10 applies InvShiftRows -> InvSubBytes -> AddRoundKey(w[0..3])."
        ],
        mechanism: {
          title: "Encryption vs. Direct Inverse Decryption Round Order (AES-128)",
          table: {
            headers: ["Stage", "Encryption (Slide 17a)", "Decryption (Slide 17b)"],
            rows: [
              ["Initial (Round 0)", "AddRoundKey (w[0..3])", "AddRoundKey (w[40..43])"],
              ["Rounds 1 to 9 (4 stages)", "SubBytes -> ShiftRows -> MixColumns -> AddRoundKey", "InvShiftRows -> InvSubBytes -> AddRoundKey -> InvMixColumns"],
              ["Final Round 10 (3 stages)", "SubBytes -> ShiftRows -> AddRoundKey (w[40..43])", "InvShiftRows -> InvSubBytes -> AddRoundKey (w[0..3])"]
            ]
          }
        },
        examTip: "Be ready to explain WHY MixColumns is omitted in Round 10 (required to keep encryption and decryption structurally symmetric and reversible) and WHY the cipher starts and ends with AddRoundKey.",
        commonMistakes: "Thinking AES uses a Feistel structure, or claiming AES encryption and decryption algorithms are identical (unlike DES, AES decryption requires inverse functions)."
      },
      {
        id: "L7-3",
        title: "SubBytes Transformation (S-Box and Inverse S-Box)",
        slideRefs: "Lecture 7, Slides 19-24",
        definition: "SubBytes is a byte-by-byte nonlinear substitution using a fixed 16 x 16 lookup table (the AES S-box) containing a permutation of all 256 possible 8-bit byte values. For each byte in the State, the leftmost 4 bits (high hex nibble) select the row x (0..F) and the rightmost 4 bits (low hex nibble) select the column y (0..F), replacing the byte with S-box[x][y]. The S-box is specifically designed for resistance against cryptanalytic attacks, low input-output bit correlation, and mathematical nonlinearity. Decryption uses the 16 x 16 Inverse S-box (InvSubBytes).",
        romanUrdu: "SubBytes AES ka wahid nonlinear step hai jo cipher ko confusion deta hai. Yeh ek 16 x 16 ka fixed table (S-box) use karta hai jismein 00 se FF tak saare 256 bytes ki unique permutation hoti hai. State ke har byte ko do hex digits (left 4 bits = row x, right 4 bits = column y) mein dekhein aur S-box ke us row aur column par likha naya byte utha lein. Maslan agar byte 'EA' hai, toh row E aur column A dekhne par S-box se '87' milta hai! Decryption mein Inverse S-box use hota hai: row 8 aur column 7 dekhne par wapas 'EA' mil jata hai.",
        analogy: "Like looking up coordinates on a 16x16 chessboard where the first hex digit gives the row and the second hex digit gives the column, and every square holds a unique replacement byte.",
        keyPoints: [
          "S-box size: 16 x 16 = 256 unique byte entries (bijective permutation of 0x00..0xFF).",
          "Indexing rule: Leftmost 4 bits = Row (x), Rightmost 4 bits = Column (y).",
          "Design criteria (Slide 24): Resistant to known cryptanalytic attacks, low correlation between input and output bits, NOT a linear mathematical function of the input.",
          "Worked Slide 23 sample lookups: EA -> 87, 04 -> F2, 65 -> 4D, 85 -> 97, 83 -> EC, 45 -> 6E, 5D -> 4C, 96 -> 90.",
          "Inverse: InvSubBytes looks up each byte in the 16x16 Inverse S-box (e.g., InvSbox[8][7] = EA)."
        ],
        mechanism: {
          title: "SubBytes Lookup Verification (Slide 23 First Column)",
          steps: [
            "Byte s_{0,0} = EA -> Row E, Col A in S-box -> 87.",
            "Byte s_{1,0} = 83 -> Row 8, Col 3 in S-box -> EC.",
            "Byte s_{2,0} = 5C -> Row 5, Col C in S-box -> 4A.",
            "Byte s_{3,0} = F0 -> Row F, Col 0 in S-box -> 8C."
          ]
        },
        examTip: "Always read the FIRST hex digit as ROW and SECOND hex digit as COLUMN: and remember SubBytes is the ONLY nonlinear transformation in AES!",
        commonMistakes: "Swapping row and column indices (looking up Col E, Row A instead of Row E, Col A)."
      },
      {
        id: "L7-4",
        title: "ShiftRows Transformation (and InvShiftRows)",
        slideRefs: "Lecture 7, Slides 25-27, 49",
        definition: "ShiftRows is a byte-level transposition operating independently on each of the four rows of the State matrix: Row 0 (first row) is unchanged; Row 1 (second row) undergoes a 1-byte circular left shift; Row 2 (third row) undergoes a 2-byte circular left shift; Row 3 (fourth row) undergoes a 3-byte circular left shift (equivalent to a 1-byte circular right shift). InvShiftRows reverses this by performing circular RIGHT shifts of 0, 1, 2, and 3 bytes on Rows 0 through 3 respectively.",
        romanUrdu: "ShiftRows AES ka transposition step hai jo bytes ko alag-alag columns mein bikhair deta hai (inter-column diffusion). Rule behad asaan hai: Row 0 ko bilkul na chhero (0 shift), Row 1 ko 1 byte circular LEFT shift karo, Row 2 ko 2 bytes circular LEFT shift karo, aur Row 3 ko 3 bytes circular LEFT shift karo (jo 1 byte right shift ke barabar hai). Decryption (InvShiftRows) mein bas direction ulta kar ke 0, 1, 2, 3 bytes circular RIGHT shift kar dete hain.",
        analogy: "Think of a 4-ring combination lock where you leave the top ring still, twist ring 2 one click left, ring 3 two clicks left, and ring 4 three clicks left.",
        keyPoints: [
          "Forward ShiftRows (Circular LEFT): Row 0 = 0 bytes, Row 1 = 1 byte, Row 2 = 2 bytes, Row 3 = 3 bytes.",
          "Inverse InvShiftRows (Circular RIGHT): Row 0 = 0 bytes, Row 1 = 1 byte, Row 2 = 2 bytes, Row 3 = 3 bytes.",
          "Purpose: Ensures the 4 bytes of any single input column are spread across all 4 distinct columns before MixColumns runs.",
          "Source Audit Note (Slide 49): Supplementary Slide 49 uses row-major labels b0..b15 (conflicting with AES column-major convention on Slides 6-7) and inconsistent capitalization B7, B11."
        ],
        mechanism: {
          title: "Worked ShiftRows Matrix (Slide 27)",
          table: {
            headers: ["Row", "Before ShiftRows", "Shift Applied", "After ShiftRows"],
            rows: [
              ["Row 0", "87  F2  4D  97", "0-byte left", "87  F2  4D  97"],
              ["Row 1", "EC  6E  4C  90", "1-byte left", "6E  4C  90  EC"],
              ["Row 2", "4A  C3  46  E7", "2-byte left", "46  E7  4A  C3"],
              ["Row 3", "8C  D8  95  A6", "3-byte left", "A6  8C  D8  95"]
            ]
          }
        },
        examTip: "Quick check for Row 3: a 3-byte circular left shift on a 4-byte row simply moves the last byte to the front!",
        commonMistakes: "Shifting columns instead of rows, or shifting Row 0 by 1 byte instead of leaving Row 0 untouched."
      },
      {
        id: "L7-5",
        title: "AddRoundKey Transformation",
        slideRefs: "Lecture 7, Slides 28-30",
        definition: "AddRoundKey performs a bitwise XOR between the 128-bit State matrix and the 128-bit round key (viewed column-wise as four 32-bit words w_i..w_{i+3}, or equivalently byte-by-byte). Because XOR is its own inverse (A XOR K XOR K = A), Inverse AddRoundKey is completely identical to Forward AddRoundKey.",
        romanUrdu: "AddRoundKey AES ka sab se seedha lekin sab se zaroori step hai kyunke poore AES mein sirf yahi stage secret key ko State ke sath milati hai. Is mein 4x4 State matrix ke 128 bits ko 4x4 Round Key ke 128 bits ke sath byte-by-byte (ya column-by-column) XOR kar diya jata hai. Kyunke XOR khud apna inverse hota hai, decryption mein AddRoundKey ka bilkul wahi operation lagta hai.",
        analogy: "Applying AddRoundKey is like flipping light switches according to a secret mask: flipping the exact same switches a second time returns every light to its original state.",
        keyPoints: [
          "Operation: s'_{r,c} = s_{r,c} XOR k_{r,c} (128-bit bitwise XOR).",
          "Column-wise view: Each 4-byte State column is XORed with one 32-bit word w_{i+c} of the expanded key.",
          "Self-inverse: InvAddRoundKey == AddRoundKey.",
          "Source Discrepancy Note (Slide 30 vs. Slide 48): Slide 30's Round 9 key uses 6A in cell (3,3) (yielding BC XOR 6A = D6), whereas Slide 48's verified Key Expansion computes 6E (which would yield D2). This is a known Stallings textbook erratum."
        ],
        mechanism: {
          title: "Byte-Level Hex XOR Example (Slide 30, First Column)",
          steps: [
            "Row 0: 47 (0100 0111) XOR AC (1010 1100) = 1110 1011 = EB.",
            "Row 1: 37 (0011 0111) XOR 77 (0111 0111) = 0100 0000 = 40.",
            "Row 2: 94 (1001 0100) XOR 66 (0110 0110) = 1111 0010 = F2.",
            "Row 3: ED (1110 1101) XOR F3 (1111 0011) = 0001 1110 = 1E."
          ]
        },
        examTip: "Always convert each hex digit into 4 binary bits before XORing in an exam to avoid mental hex-XOR slips.",
        commonMistakes: "Adding hex bytes numerically (with carries) instead of performing bitwise XOR (no carries)."
      },
      {
        id: "L7-6",
        title: "MixColumns Transformation and GF(2^8) Arithmetic",
        slideRefs: "Lecture 7, Slides 31-39, 50",
        definition: "MixColumns operates independently on each 4-byte column of the State by multiplying it on the left by a fixed 4x4 matrix [[02,03,01,01],[01,02,03,01],[01,01,02,03],[03,01,01,02]] using arithmetic in the finite field GF(2^8). In GF(2^8), addition is bitwise XOR; multiplication by {01} is identity; multiplication by {02} shifts left by 1 bit (dropping MSB a_7 and inserting 0 at LSB) and conditionally XORs with 00011011 (0x1B, representing x^8 + x^4 + x^3 + x + 1) if and only if a_7 = 1; multiplication by {03} is computed as A XOR ({02} . A). Each output byte becomes a function of all four bytes in that column. InvMixColumns multiplies by [[0E,0B,0D,09], ...] (computation details explicitly beyond course scope per Slide 39).",
        romanUrdu: "MixColumns har column ke 4 bytes ko aapas mein mix kar deta hai takay output ka har byte us poore column ke chaaron bytes par depend kare (strong diffusion). Is mein aam decimal multiplication nahi hoti, balkay finite field GF(2^8) ki arithmetic chalti hai jiske 4 aasan rules hain: (1) Addition = simple bitwise XOR, (2) {01} * A = A wahi rehta hai, (3) {02} * A = byte A ko binary mein likh kar uski sab se left bit (MSB, a_7) check karo: byte ko 1 bit left shift karo (MSB hata kar right mein 0 lagao); agar hatayi hui MSB 0 thi toh wahi answer hai, aur agar MSB 1 thi toh result ko 0001 1011 (0x1B) ke sath XOR kar do! (4) {03} * A = A XOR ({02} * A). Yaad rakhein Round 10 (final round) mein MixColumns skip hota hai.",
        analogy: "While ShiftRows shuffles bytes horizontally across columns, MixColumns blends all four bytes vertically inside each column like four paint colors mixed in four different ratios, ensuring every output byte depends on the entire column.",
        keyPoints: [
          "GF(2^8) Addition: c_i = a_i XOR b_i (bitwise XOR, no carry).",
          "GF(2^8) {02} . A rule: Left-shift 1 bit (a_6 a_5 ... a_0 0). If MSB a_7 == 0, stop; if MSB a_7 == 1, XOR with 0001 1011 (0x1B).",
          "GF(2^8) {03} . A rule: A XOR ({02} . A).",
          "Forward MixColumns Matrix: rows are cyclic right shifts of [02, 03, 01, 01].",
          "Inverse MixColumns Matrix (Slide 39): rows are cyclic right shifts of [0E, 0B, 0D, 09] (multiplication details explicitly outside CEN-451 exam scope).",
          "Source Audit Notes: Slide 34 renders the multiplication symbol as '¥'; Slide 50 mistakenly titles MixColumns 'Mix Column Transposition' (MixColumns is a linear GF(2^8) matrix transformation, NOT a transposition)."
        ],
        mechanism: {
          title: "Single-Column MixColumns Equations (Slide 33)",
          steps: [
            "s'_{0,j} = ({02} . s_{0,j}) XOR ({03} . s_{1,j}) XOR s_{2,j} XOR s_{3,j}",
            "s'_{1,j} = s_{0,j} XOR ({02} . s_{1,j}) XOR ({03} . s_{2,j}) XOR s_{3,j}",
            "s'_{2,j} = s_{0,j} XOR s_{1,j} XOR ({02} . s_{2,j}) XOR ({03} . s_{3,j})",
            "s'_{3,j} = ({03} . s_{0,j}) XOR s_{1,j} XOR s_{2,j} XOR ({02} . s_{3,j})"
          ]
        },
        examTip: "Always check the ORIGINAL byte's MSB (bit a_7) BEFORE shifting! That single bit decides whether you XOR with 0001 1011 (0x1B) or not.",
        commonMistakes: "Checking the MSB AFTER shifting instead of BEFORE shifting, or XORing with 0x1B even when MSB = 0.",
        checkpoint: {
          question: "Compute {02} . {87} in GF(2^8). Why is XOR with 0001 1011 required here?",
          answer: "{87} = 1000 0111. Its original MSB is 1, so we drop MSB and append 0 at LSB (0000 1110), then XOR with 0001 1011 -> 0001 0101 = {15}."
        }
      },
      {
        id: "L7-7",
        title: "AES-128 Key Expansion (RotWord, SubWord, Rcon, and Function g)",
        slideRefs: "Lecture 7, Slides 41-48, 51-52",
        definition: "For AES-128, the Key Expansion algorithm takes the initial 4-word (16-byte) cipher key as w[0..3] and generates 40 additional words (44 words = 176 bytes total, forming eleven 128-bit round keys), filled four words at a time. Each new word w[i] depends on w[i - 1] and w[i - 4]: when i is NOT a multiple of 4, w[i] = w[i - 1] XOR w[i - 4]; when i IS a multiple of 4, w[i] = g(w[i - 1]) XOR w[i - 4]. Function g performs three sub-steps on its 4-byte input word: (1) RotWord (1-byte circular left shift), (2) SubWord (AES S-box lookup on all 4 bytes), and (3) XOR with the 4-byte Round Constant Rcon[j] = [RC[j], 00, 00, 00] where j = i / 4.",
        romanUrdu: "AES-128 mein original key sirf 16 bytes (4 words: w[0], w[1], w[2], w[3]) ki hoti hai, lekin humein Round 0 se Round 10 tak total 11 round keys (44 words = 176 bytes) chahiye. Key Expansion har naya round 4 words ke batch mein banata hai. Rule bohot saaf hai: agar word index i 4 ka multiple NAHI hai (jaise w[37], w[38], w[39]), toh bas seedha pichla word w[i-1] aur 4 steps peeche wala word w[i-4] XOR kar do! Lekin agar i 4 ka multiple HAI (har naye round ka pehla word, jaise w[4], w[8], ..., w[36]), toh w[i-1] ko pehle function g se guzara jata hai: (1) RotWord (1 byte left rotate), (2) SubWord (chaaron bytes ko S-box se replace karo), (3) Round Constant Rcon[j] = [RC[j], 00, 00, 00] se XOR karo: aur phir usay w[i-4] se XOR kar ke w[i] hasil kar lo!",
        analogy: "Think of generating 10 new weekly passwords from last week's 4-word passphrase: Word 1 goes through a strict 3-step scrambler (g-function + week number constant) to prevent symmetry across rounds, and Words 2, 3, and 4 cascade rapidly by XORing with the newly created word.",
        keyPoints: [
          "AES-128 schedule size: 4 input words (16B) -> 44 expanded words (176B) -> 11 round keys (4 words each).",
          "Recurrence formulas: For i mod 4 == 0: w[i] = w[i - 4] XOR g(w[i - 1]). For i mod 4 != 0: w[i] = w[i - 4] XOR w[i - 1].",
          "Function g pipeline: RotWord([B0, B1, B2, B3]) = [B1, B2, B3, B0] -> SubWord (4 S-box lookups) -> XOR [RC[j], 00, 00, 00] where j = i / 4.",
          "All 10 Round Constants RC[1..10] (Slide 44): 01, 02, 04, 08, 10, 20, 40, 80, 1B, 36. (Notice each RC[j] = {02} . RC[j-1] in GF(2^8), which is why after 80 comes 1B and then 36!)",
          "Source Audit Notes: Slide 47 conflates 1-byte RC[9] with 4-byte Rcon[9] and misformats the w[i-4] equation line (table below it is exact); Slide 51's 'Two One Nine Two' table has two ASCII hex typos (N=43->4E, e=25->65), while Slide 52 uses the true bytes and verified ciphertext 29 C3 50 5F 57 14 20 F6 40 22 99 B3 1A 02 D7 3A."
        ],
        mechanism: {
          title: "Complete AES-128 Round Constant Table RC[j] (Slide 44)",
          table: {
            headers: ["Round j", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
            rows: [
              ["RC[j] (hex)", "01", "02", "04", "08", "10", "20", "40", "80", "1B", "36"],
              ["Rcon[j] word", "01000000", "02000000", "04000000", "08000000", "10000000", "20000000", "40000000", "80000000", "1B000000", "36000000"]
            ]
          }
        },
        examTip: "You don't even have to blindly memorize RC[1..10]: start at 01 and double each round (01, 02, 04, 08, 10, 20, 40, 80); at Round 9, 80 overflows MSB=1 so 00 XOR 1B = 1B; at Round 10, double 1B -> 36!",
        commonMistakes: "Applying RC[j] to all 4 bytes of the word instead of ONLY the leftmost byte (the three rightmost bytes of Rcon[j] are always 00), or forgetting to run RotWord BEFORE SubWord."
      }
    ]
  }
];

// Lectures 8 to 12 for CEN-451 Theory & Notes
const THEORY_PART_3 = [
  {
    id: "lec-08",
    number: "Lecture 8",
    title: "Public-Key Cryptography and RSA",
    sourceFile: "8-PublicKey-DES-CEN451-BSE-S2026-24112026-105134am.pptx",
    slideCount: 32,
    overview: "Covers asymmetric cryptography motivation, PKI, Confidentiality Mode, Authentication (Digital Signature) Mode, Combined Mode, algorithm application matrix (RSA, ECC, DH, DSS), and the complete RSA cryptosystem with mathematical requirements and worked modular exponentiation.",
    topics: [
      {
        id: "L8-1",
        title: "Public-Key Cryptography Motivation, Terminologies, and Characteristics",
        slideRefs: "Lecture 8, Slides 2-5",
        definition: "Public-key (asymmetric) cryptography uses two mathematically related keys: a Public Key (PU) and a Private Key (PR): to perform complementary operations (encryption/decryption or signature generation/verification). It evolved to solve two fundamental problems of symmetric encryption: (1) Key Distribution without having to trust a Key Distribution Center (KDC), and (2) Digital Signatures to verify that a message originated intact from the claimed sender. Public Key Infrastructure (PKI) is the set of policies, processes, server platforms, software, and workstations used to administer digital certificates and public-private key pairs.",
        romanUrdu: "Symmetric encryption mein do bohot bare masle thay: pehla yeh ke secret key securely doosre bande tak kaise pahunchayein (bina kisi central Key Distribution Center par trust kiye), aur doosra Digital Signatures (kaise sabit karein ke message waqai claimed sender ne bheja hai aur raste mein change nahi hua). In dono maslon ka hal Public-Key Cryptography (Asymmetric) ne diya. Is mein har user ke paas do mathematically linked keys hoti hain: ek Public Key (sab ko pata) aur ek Private Key (sirf owner ke paas). Ek ahem misconception yaad rakhein (Slide 2): cryptanalysis ke lihaz se symmetric ya public-key mein se koi bhi inherently doosre se superior nahi hai, aur public-key mein computational overhead zyada hota hai.",
        analogy: "Think of PKI as the national passport office: it issues verified identity certificates linking each citizen's name to their public key, so strangers can trust whose public key they are using.",
        keyPoints: [
          "Two symmetric problems solved (Slide 4): (1) Key distribution without trusting a KDC, (2) Digital signatures.",
          "Misconception check (Slide 2): Neither symmetric nor public-key encryption is inherently superior with respect to cryptanalysis; public-key incurs computational overhead in key management and signatures.",
          "Asymmetric Keys (Slide 3): Two related keys (public and private) performing complementary operations.",
          "PKI (Slide 3): Policies, processes, server platforms, software, and workstations administering certificates and key pairs.",
          "Two general characteristics (Slide 5): (a) Computationally infeasible to derive the decryption key given only the algorithm and encryption key; (b) Either key can be used for encryption with the other used for decryption (true for RSA, though not all asymmetric algorithms)."
        ],
        mechanism: {
          title: "Complementary Key Pair Property",
          steps: [
            "Each participant locally generates a matched key pair (PU, PR); PR is never transmitted.",
            "Knowledge of algorithm + PU + ciphertext samples must remain insufficient to compute PR.",
            "In reversible schemes like RSA, D(PR, E(PU, X)) = X (Confidentiality) AND D(PU, E(PR, X)) = X (Authentication)."
          ]
        },
        examTip: "Always state BOTH problems public-key cryptography was invented to solve: (1) Key distribution (without trusting a KDC) and (2) Digital signatures.",
        commonMistakes: "Claiming public-key cryptography completely replaces symmetric encryption or is immune to cryptanalysis: both are false."
      },
      {
        id: "L8-2",
        title: "Public-Key Cryptosystems: Confidentiality Mode",
        slideRefs: "Lecture 8, Slides 6-10",
        definition: "In Public-Key Confidentiality Mode, the sender (e.g., Bob) encrypts plaintext X using the RECIPIENT's public key (PU_a) obtained from a public register or key ring: Y = E(PU_a, X). Upon receiving Y, only the recipient (Alice) can decrypt it using her own locally generated private key (PR_a): X = D(PR_a, Y). Because private keys are never distributed and only Alice holds PR_a, confidentiality is guaranteed.",
        romanUrdu: "Confidentiality Mode mein agar Bob ne Alice ko secret message bhejna hai, toh Bob apni public key ring se ALICE ki Public Key (PU_a) uthata hai aur message encrypt karta hai: Y = E(PU_a, X). Ab duniya mein koi aur: yahan tak ke khud Bob bhi!: us ciphertext ko decrypt nahi kar sakta, kyunke usay kholne wali Private Key (PR_a) sirf aur sirf Alice ke paas hai jo usne locally generate ki thi aur kabhi kisi ko nahi bheji. Is tarah message 100% confidential rehta hai. Alice jab chahe apna key pair change kar ke nayi public key publish kar sakti hai.",
        analogy: "Anyone can click Alice's open padlock (PU_a) shut on a metal box, but once snapped shut, only Alice's private brass key (PR_a) can unlock it.",
        keyPoints: [
          "Encryption key: Receiver's Public Key (PU_receiver) -> Y = E(PU_b, X).",
          "Decryption key: Receiver's Private Key (PR_receiver) -> X = D(PR_b, Y).",
          "Key management (Slides 8-9): Each user puts PU in a public register and maintains a public key ring of others' public keys; PR is generated locally and never distributed; users can replace their key pair anytime.",
          "Cryptanalyst model (Slide 10): Attacker observes ciphertext Y AND knows public key PU_b, trying to estimate X_hat and PR_b_hat.",
          "Limitation: Provides Confidentiality ONLY, not Sender Authentication (since anyone has access to Alice's public key and could pretend to be Bob)."
        ],
        mechanism: {
          title: "Confidentiality Mode Flow (Bob -> Alice)",
          steps: [
            "Step 1: Alice generates (PU_a, PR_a) locally and publishes PU_a in the public directory.",
            "Step 2: Bob retrieves PU_a from his public key ring and computes Y = E(PU_a, X).",
            "Step 3: Bob sends Y across the insecure channel.",
            "Step 4: Alice decrypts with her private key: X = D(PR_a, Y)."
          ]
        },
        examTip: "Memory hook: For CONFIDENTIALITY, always lock with the RECEIVER's PUBLIC key (so only the receiver can unlock with their PRIVATE key).",
        commonMistakes: "Encrypting with the sender's public key (the receiver doesn't have the sender's private key and could never decrypt it!)."
      },
      {
        id: "L8-3",
        title: "Public-Key Cryptosystems: Authentication Mode (Digital Signature)",
        slideRefs: "Lecture 8, Slides 12-14",
        definition: "In Public-Key Authentication Mode, the sender (A) encrypts plaintext X using the SENDER's own private key (PR_a): Y = E(PR_a, X). The receiver (B) decrypts Y using the sender's public key (PU_a): X = D(PU_a, Y). Because only A possesses PR_a, successful decryption with PU_a proves that only A could have prepared the message, serving as a digital signature (authentication and integrity), though it provides NO confidentiality since anyone with PU_a can decrypt Y.",
        romanUrdu: "Authentication Mode mein ulta kaam hota hai: sender A message ko APNI Private Key (PR_a) se encrypt karta hai: Y = E(PR_a, X). Receiver B usay A ki Public Key (PU_a) se decrypt karta hai: X = D(PU_a, Y). Kyunke A ki private key poori duniya mein sirf A ke paas hai, agar message PU_a se sahi decrypt ho gaya toh 100% sabit ho jata hai ke yeh message sirf A ne banaya tha (Digital Signature!). Lekin dhyan rahe: is mode mein Confidentiality BILKUL nahi hoti, kyunke koi bhi eavesdropper A ki public key utha kar message parh sakta hai.",
        analogy: "Like a royal wax seal stamped with the King's unique signet ring (PR_a): everyone in the kingdom can read the open proclamation (no confidentiality), and everyone can verify the stamp against the King's public emblem (PU_a) to prove it genuinely came from the King.",
        keyPoints: [
          "Encryption (signing) key: Sender's Private Key (PR_a) -> Y = E(PR_a, X).",
          "Decryption (verification) key: Sender's Public Key (PU_a) -> X = D(PU_a, Y).",
          "Security provided: Authentication and Digital Signature (only A could create Y; nobody else can alter Y without PR_a).",
          "Security NOT provided: Confidentiality (any observer with PU_a can recover X).",
          "Cryptanalyst model (Slide 14): Attacker taps Y and PU_a; notice diagram shows only PR_a_hat (not X_hat, because X is already readable using PU_a)."
        ],
        mechanism: {
          title: "Authentication Mode Flow (Source A -> Destination B)",
          steps: [
            "Step 1: Source A encrypts message X using A's private key PR_a -> Y = E(PR_a, X).",
            "Step 2: Source A transmits Y to Destination B.",
            "Step 3: Destination B fetches PU_a from its public key ring and computes X = D(PU_a, Y).",
            "Step 4: Readable recovery of X verifies A's authorship (digital signature)."
          ]
        },
        examTip: "Memory hook: For AUTHENTICATION (Signature), sign with the SENDER's PRIVATE key so anyone can verify with the SENDER's PUBLIC key.",
        commonMistakes: "Claiming private-key encryption provides confidentiality: Slide 15 explicitly warns that private-key encryption is NOT safe from eavesdropping."
      },
      {
        id: "L8-4",
        title: "Combined Confidentiality and Authentication (Double Use)",
        slideRefs: "Lecture 8, Slides 15-17",
        definition: "To achieve BOTH authentication (digital signature) and confidentiality simultaneously, the public-key scheme is applied twice in sequence. Source A first signs plaintext X with A's private key (Y = E(PR_a, X)) and then encrypts Y with Destination B's public key: Z = E(PU_b, E(PR_a, X)). Destination B reverses the layers by first decrypting Z with B's private key (Y = D(PR_b, Z)) and then verifying with A's public key: X = D(PU_a, D(PR_b, Z)).",
        romanUrdu: "Agar aapko ek hi message mein Authentication (digital signature) AUR Confidentiality dono chahiye, toh public-key encryption do dafa lagani parti hai (Sign-then-Encrypt). Step 1: Sender A pehle message ko APNI Private Key (PR_a) se encrypt (sign) karta hai -> Y banta hai. Step 2: Phir A us Y ko RECEIVER B ki Public Key (PU_b) se dobara encrypt karta hai -> final ciphertext Z banta hai. Ab koi eavesdropper Z nahi khol sakta (Confidentiality). Receiver B pehle APNI Private Key (PR_b) se bahar ki layer kholta hai (Y milta hai), aur phir A ki Public Key (PU_a) se andar ki layer verify karta hai (original X milta hai, Authentication proved!).",
        analogy: "First you sign a check with your unique signature (PR_a for authentication), then you place the signed check inside a locked briefcase using the recipient's padlock (PU_b for confidentiality). The recipient unlocks the briefcase (PR_b) and then inspects your signature (PU_a).",
        keyPoints: [
          "Sender formula: Z = E(PU_b, E(PR_a, X)).",
          "Receiver formula: X = D(PU_a, D(PR_b, Z)).",
          "Order matters: Outer layer is Confidentiality (PU_b / PR_b), inner layer is Digital Signature (PR_a / PU_a).",
          "Provides: Confidentiality + Authentication + Non-repudiation (at the cost of four public-key operations total)."
        ],
        mechanism: {
          title: "Four-Operation Double-Use Pipeline (Slide 16)",
          steps: [
            "1. Source A signs: Y = E(PR_a, X)  [Authentication / Digital Signature]",
            "2. Source A encrypts: Z = E(PU_b, Y)  [Confidentiality]",
            "3. Destination B decrypts outer layer: Y = D(PR_b, Z)  [Only B can unlock]",
            "4. Destination B verifies inner layer: X = D(PU_a, Y)  [Proves only A sent it]"
          ]
        },
        examTip: "Write both nested formulas Z = E(PU_b, E(PR_a, X)) and X = D(PU_a, D(PR_b, Z)) clearly and show that keys peel off in LIFO (last-in, first-out) order.",
        commonMistakes: "Reversing the decryption order at B (trying D(PU_a, Z) first fails because Z is encrypted under PU_b, not PR_a)."
      },
      {
        id: "L8-5",
        title: "Applications of Public-Key Cryptosystems and Algorithm Support Matrix",
        slideRefs: "Lecture 8, Slides 18-19",
        definition: "Public-key cryptosystems serve three broad application categories: (1) Encryption/Decryption (sender encrypts with recipient's public key), (2) Digital Signature (sender signs with its own private key), and (3) Key Exchange (two parties cooperate to establish a symmetric session key). Not every algorithm supports all three: RSA and Elliptic Curve Cryptography (ECC) support all three, Diffie-Hellman supports ONLY Key Exchange, and DSS (Digital Signature Standard) supports ONLY Digital Signatures.",
        romanUrdu: "Public-key cryptosystems ke 3 main kaam hain: Encryption/Decryption, Digital Signatures, aur Key Exchange (symmetric session key share karne ke liye). Exam mein Slide 19 ki 4-row table bohot important hai: RSA aur Elliptic Curve teeno kaam kar sakte hain (Yes/Yes/Yes); Diffie-Hellman SIRF Key Exchange kar sakta hai (No/No/Yes); aur DSS (Digital Signature Standard) SIRF Digital Signature bana sakta hai (No/Yes/No).",
        analogy: "RSA and ECC are Swiss Army knives (three tools in one), whereas Diffie-Hellman is a specialized key-exchange wrench and DSS is a dedicated signature stamp.",
        keyPoints: [
          "RSA: Encryption/Decryption = Yes, Digital Signature = Yes, Key Exchange = Yes.",
          "Elliptic Curve (ECC): Encryption/Decryption = Yes, Digital Signature = Yes, Key Exchange = Yes.",
          "Diffie-Hellman: Encryption/Decryption = No, Digital Signature = No, Key Exchange = Yes.",
          "DSS (Digital Signature Standard): Encryption/Decryption = No, Digital Signature = Yes, Key Exchange = No."
        ],
        mechanism: {
          title: "Algorithm Capability Matrix (Lecture 8, Slide 19)",
          table: {
            headers: ["Algorithm", "Encryption / Decryption", "Digital Signature", "Key Exchange"],
            rows: [
              ["RSA", "Yes", "Yes", "Yes"],
              ["Elliptic Curve", "Yes", "Yes", "Yes"],
              ["Diffie-Hellman", "No", "No", "Yes"],
              ["DSS", "No", "Yes", "No"]
            ]
          }
        },
        examTip: "Memorize the exact 4x3 table on Slide 19: it is a staple MCQ and short-question table in CEN-451.",
        commonMistakes: "Saying Diffie-Hellman can encrypt messages directly or create digital signatures: it is strictly for Key Exchange."
      },
      {
        id: "L8-6",
        title: "The RSA Algorithm: Requirements, Key Generation, and Security",
        slideRefs: "Lecture 8, Slides 20-31",
        definition: "RSA is the most widely deployed general-purpose public-key block cipher, operating on integer plaintext M and ciphertext C in the range 0 <= M < n (typically n is 1024 bits / 309 decimal digits, n < 2^1024). Key generation selects two distinct private primes p and q, computes modulus n = pq and Euler's totient phi(n) = (p - 1)(q - 1), chooses public exponent e with 1 < e < phi(n) and gcd(phi(n), e) = 1, and computes private exponent d = e^-1 mod phi(n) via Extended Euclidean Algorithm. Public key is PU = {e, n}; Private key is PR = {d, n}. Encryption computes C = M^e mod n; Decryption computes M = C^d mod n. RSA security rests on the computational intractability of factoring large composite integers n = pq into their prime factors.",
        romanUrdu: "RSA duniya ka sab se mashhoor general-purpose public-key algorithm hai. Is mein plaintext M aur ciphertext C dono 0 se n-1 ke darmiyan integers hote hain (typical n = 1024 bits yaani ~309 decimal digits). RSA ke 5 key-generation steps bilkul yaad kar lein: (1) do alag prime numbers p aur q chuno (private), (2) n = p * q nikalo (public), (3) Euler's totient phi(n) = (p - 1)(q - 1) nikalo, (4) public exponent e aisa chuno ke 1 < e < phi(n) aur gcd(phi(n), e) = 1 ho, (5) Extended Euclidean Algorithm se private exponent d = e^-1 mod phi(n) nikalo (takay e * d ≡ 1 mod phi(n)). Encryption hai C = M^e mod n aur Decryption hai M = C^d mod n. RSA ki security is mathematical fact par hai ke do bade prime numbers ko multiply karna aasan hai, lekin unke product n ko wapas p aur q mein factor karna behad mushkil hai: aur agar p, q nahi pata toh attacker phi(n) aur d nahi nikal sakta!",
        analogy: "Multiplying two giant 512-bit primes p and q to publish n is like mixing two secret paint colors to show the final shade; anyone can use the mixed shade (n), but recovering the exact original prime colors (p, q) from n alone is computationally infeasible.",
        keyPoints: [
          "Three RSA Requirements (Slide 23): (1) Find e, d, n such that M^(ed) mod n = M for all M < n; (2) Easy to compute M^e mod n and C^d mod n; (3) Infeasible to determine d given only e and n.",
          "Key parameters: p, q (private primes, p != q); n = pq (public); phi(n) = (p-1)(q-1) (private); e (public, 1 < e < phi(n), gcd(phi(n), e) = 1); d = e^-1 mod phi(n) (private).",
          "Keys: PU = {e, n}; PR = {d, n}. Message constraint: 0 <= M < n.",
          "Encryption & Decryption: C = M^e mod n; M = C^d mod n.",
          "Worked Example (Slides 27-30): p=17, q=11 -> n=187, phi(n)=160, e=7 -> d=23; M=88 -> C = 88^7 mod 187 = 11 -> M = 11^23 mod 187 = 88.",
          "Slide 31 Practice Problem: p=3, q=11, e=17, M=32 (ASCII space) -> n=33, phi=20, d=13, C=32^17 mod 33 = 32 (degenerate fixed point because 32 ≡ -1 mod 33).",
          "Source Rendering Note (Slides 24, 25, 27): The Euler totient symbol phi was encoded as private-use glyph U+F102 in the PPTX and rendered blank on those slides; it is restored accurately throughout this study guide."
        ],
        mechanism: {
          title: "RSA Key Generation, Encryption, and Decryption Summary (Slide 26)",
          steps: [
            "1. Select primes p, q (p != q); compute n = p x q and phi(n) = (p - 1)(q - 1).",
            "2. Select e such that 1 < e < phi(n) and gcd(phi(n), e) = 1.",
            "3. Compute d = e^-1 mod phi(n) using Extended Euclidean Algorithm.",
            "4. Publish PU = {e, n}; keep PR = {d, n} (and p, q, phi(n)) strictly private.",
            "5. Encrypt (M < n): C = M^e mod n. Decrypt: M = C^d mod n (using repeated squaring / mod properties)."
          ]
        },
        examTip: "NEVER compute d modulo n! Always compute d modulo phi(n) = (p - 1)(q - 1), while Encryption and Decryption operate modulo n.",
        commonMistakes: "Using mod n instead of mod phi(n) when calculating d, forgetting the M < n constraint, or computing 88^7 directly without reducing intermediate powers mod n."
      }
    ]
  },
  {
    id: "lec-09",
    number: "Lecture 9",
    title: "Diffie-Hellman Key Exchange",
    sourceFile: "diffie-hellman-07122026-111555pm.pptx",
    slideCount: 15,
    overview: "Covers the Diffie-Hellman Key Exchange protocol, primitive roots modulo a prime, discrete logarithm security, worked modular exponentiation, brute-force attack on small parameters, and the Man-in-the-Middle (MiTM) attack with its countermeasures.",
    topics: [
      {
        id: "L9-1",
        title: "Purpose of Diffie-Hellman, Primitive Roots, and Discrete Logarithms",
        slideRefs: "Lecture 9, Slides 3-4",
        definition: "The Diffie-Hellman Key Exchange algorithm enables two users to securely establish a shared secret key over an insecure public channel for subsequent symmetric encryption (it is limited strictly to exchanging secret keys, not encrypting messages). Its security depends on the computational difficulty of computing discrete logarithms modulo a large prime. A primitive root alpha of a prime number q is an integer whose powers alpha^1 mod q, alpha^2 mod q, ..., alpha^(q-1) mod q are all distinct and generate every integer from 1 to q - 1 in some permutation.",
        romanUrdu: "Diffie-Hellman algorithm ka sirf ek hi maqsad hai: do users (Alice aur Bob) ek insecure public network ke upar mil kar ek common secret key bana lein jisay woh baad mein AES ya DES jaise symmetric cipher mein use kar sakein. Yeh direct messages encrypt nahi karta! Iski security 'Discrete Logarithm Problem' ki mushkil par khari hai: alpha^X mod q calculate karna bohot aasan hai, lekin Y = alpha^X mod q se wapas X nikalna bade primes ke liye namumkin ke qareeb hai. Primitive root alpha woh khaas number hota hai jiski powers 1 se q-1 tak mod q lene par 1 se q-1 tak saare numbers bina repeat huye ban jate hain.",
        analogy: "Think of mixing public yellow paint (q, alpha) with Alice's secret red and Bob's secret blue: mixing paint is easy (modular exponentiation), exchanging the mixed bowls publicly is safe, and adding your own secret color to the other person's bowl yields the exact same final shade: while an eavesdropper cannot 'unmix' the paint (discrete log).",
        keyPoints: [
          "Exclusive purpose: Securely exchanging a shared secret key for subsequent symmetric encryption.",
          "Hardness assumption: Difficulty of computing discrete logarithms (solving alpha^X ≡ Y mod q for X).",
          "Primitive root condition: alpha < q and {alpha^1, alpha^2, ..., alpha^(q-1)} mod q = {1, 2, ..., q - 1} (all q - 1 values distinct).",
          "Notation Note: Slide 4 uses (p, a) while Slides 5-12 use (q, alpha); both denote (prime modulus, primitive root)."
        ],
        mechanism: {
          title: "Testing a Primitive Root (Example: alpha = 2 mod q = 5)",
          steps: [
            "2^1 mod 5 = 2",
            "2^2 mod 5 = 4",
            "2^3 mod 5 = 3",
            "2^4 mod 5 = 1",
            "Generated set = {2, 4, 3, 1} = all integers from 1 to 4 -> 2 IS a primitive root of 5. (Whereas 4^1=4, 4^2=1 repeats -> 4 is NOT a primitive root of 5.)"
          ]
        },
        examTip: "Always state BOTH facts about Diffie-Hellman: (1) it is limited strictly to secret key exchange, and (2) its security relies on the Discrete Logarithm problem (NOT factoring like RSA!).",
        commonMistakes: "Confusing Diffie-Hellman's hardness assumption (Discrete Logarithm) with RSA's hardness assumption (Integer Factorization)."
      },
      {
        id: "L9-2",
        title: "Diffie-Hellman Key Exchange Protocol",
        slideRefs: "Lecture 9, Slides 5-12",
        definition: "Given two publicly known global parameters: a prime number q and a primitive root alpha < q: Alice selects a private random integer X_A < q and computes public value Y_A = alpha^(X_A) mod q; Bob independently selects private random integer X_B < q and computes Y_B = alpha^(X_B) mod q. They exchange Y_A and Y_B in plaintext. Alice computes shared secret K = (Y_B)^(X_A) mod q and Bob computes K = (Y_A)^(X_B) mod q. By laws of exponents, both obtain the identical key K = alpha^(X_A * X_B) mod q.",
        romanUrdu: "Diffie-Hellman protocol chaar aasan steps mein mukammal hota hai: (1) Publicly ek prime number q aur uska primitive root alpha agree kar lo. (2) Alice apna secret number X_A < q chunti hai aur public value Y_A = alpha^(X_A) mod q nikal kar Bob ko bhejti hai. (3) Bob apna secret number X_B < q chunta hai aur public value Y_B = alpha^(X_B) mod q nikal kar Alice ko bhejta hai. (4) Alice K = (Y_B)^(X_A) mod q nikalti hai aur Bob K = (Y_A)^(X_B) mod q nikalta hai. Mathematical magic yeh hai ke dono ke paas bilkul same key K = alpha^(X_A * X_B) mod q aa jati hai, halanke X_A aur X_B kabhi network par bheje hi nahi gaye!",
        analogy: "Alice applies her secret twist X_A to the public base and sends it; Bob applies his secret twist X_B and sends it. When each applies their own secret twist to the received value, the combined twist X_A * X_B is identical on both sides.",
        keyPoints: [
          "Public parameters: Prime q, primitive root alpha < q, and exchanged values Y_A, Y_B.",
          "Private parameters (never sent): X_A < q (Alice) and X_B < q (Bob), plus the resulting shared secret K.",
          "Mathematical identity: (Y_B)^(X_A) mod q = (alpha^(X_B))^(X_A) mod q = alpha^(X_A X_B) mod q = (Y_A)^(X_B) mod q.",
          "Worked Lecture Example (Slides 9-12): q = 353, alpha = 3, X_A = 97, X_B = 233 -> Y_A = 40, Y_B = 248, Shared Secret K = 160.",
          "Source Discrepancy Notes: Slide 6 misprints 'Alice (X_B, Y_B)' instead of 'Bob (X_B, Y_B)'. Slides 9, 10, and 12 drop superscripts on exponents (printing 397, 3233, 24897, 40233 instead of 3^97, 3^233, 248^97, 40^233)."
        ],
        mechanism: {
          title: "Diffie-Hellman Exchange Table (q = 353, alpha = 3)",
          table: {
            headers: ["Step", "Alice", "Bob"],
            rows: [
              ["Global Public", "q = 353, alpha = 3", "q = 353, alpha = 3"],
              ["Private Key (< q)", "X_A = 97", "X_B = 233"],
              ["Public Key Sent", "Y_A = 3^97 mod 353 = 40", "Y_B = 3^233 mod 353 = 248"],
              ["Shared Secret K", "K = 248^97 mod 353 = 160", "K = 40^233 mod 353 = 160"]
            ]
          }
        },
        examTip: "Always break large exponents into smaller powers using mod properties (e.g., 3^97 = (3^20)^4 * 3^17 mod 353) so you never overflow your calculator.",
        commonMistakes: "Computing K = (Y_A)^(X_A) instead of (Y_B)^(X_A): always raise the OTHER party's public key to YOUR OWN private key!"
      },
      {
        id: "L9-3",
        title: "Diffie-Hellman Attacks: Brute-Force vs. Man-in-the-Middle (MiTM)",
        slideRefs: "Lecture 9, Slides 13-15",
        definition: "For small primes q, Diffie-Hellman can be broken by a brute-force discrete-logarithm search testing exponents a until alpha^a mod q = Y_A, which becomes computationally infeasible for large primes. However, even with huge primes, unauthenticated Diffie-Hellman is fundamentally vulnerable to an active Man-in-the-Middle (MiTM) attack because it does not authenticate participants: an active adversary (Darth) intercepts Y_A and Y_B, substitutes his own public keys Y_D1 and Y_D2 (from private keys X_D1, X_D2), and establishes two separate shared keys: K2 with Alice and K1 with Bob: allowing Darth to decrypt, read, modify, and re-encrypt all traffic transparently. This vulnerability is mitigated using digital signatures and public-key certificates.",
        romanUrdu: "Diffie-Hellman par do tarah ke attacks possible hain. Pehla hai Brute-Force Attack: agar q chota ho (jaise 353), toh attacker 3^1, 3^2, ..., 3^97 try kar ke 40 match kar lega aur X_A = 97 nikal lega: lekin bare primes (2048-bit) par brute-force namumkin hai. Doosra aur sab se khatarnak attack hai Man-in-the-Middle (MiTM) Attack, jo bare primes par bhi kaam karta hai kyunke basic Diffie-Hellman participants ko AUTHENTICATE nahi karta! Attacker Darth beech mein baith kar do private keys (X_D1, X_D2) aur do public keys (Y_D1, Y_D2) banata hai. Woh Alice ka Y_A rok kar Bob ko Y_D1 bhej deta hai, aur Bob ka Y_B rok kar Alice ko Y_D2 bhej deta hai. Natija: Alice aur Darth aapas mein key K2 share kar lete hain, aur Bob aur Darth key K1 share kar lete hain! Alice ko lagta hai woh Bob se baat kar rahi hai, lekin Darth beech mein har message decrypt, read, modify aur re-encrypt karta rehta hai. Iska hal hai Digital Signatures aur Public-Key Certificates!",
        analogy: "If two strangers exchange padlocks by mail without verifying identities, a postal thief can intercept both locks, send his own locks to each person, unlock every letter arriving from Alice, read/alter it, and re-lock it under the key he shares with Bob.",
        keyPoints: [
          "Brute-Force Attack (Slide 13): Solves 3^a mod 353 = 40 -> finds a = 97, then computes K = 248^97 mod 353 = 160. Prevented by using sufficiently large prime q.",
          "Root cause of MiTM (Slide 14): Diffie-Hellman does NOT authenticate the communicating parties.",
          "MiTM Key Assignments (Slide 15: exact lecture notation): Darth picks X_D1, X_D2 -> computes Y_D1 = alpha^(X_D1) mod q and Y_D2 = alpha^(X_D2) mod q. Darth sends Y_D2 to Alice and Y_D1 to Bob. Alice & Darth share K2 = (Y_D2)^(X_A) = (Y_A)^(X_D2) mod q. Bob & Darth share K1 = (Y_D1)^(X_B) = (Y_B)^(X_D1) mod q.",
          "MiTM Countermeasure (Slide 14): Authenticate the exchanged public keys using Digital Signatures and Public-Key Certificates."
        ],
        mechanism: {
          title: "Step-by-Step MiTM Attack Flow (Lecture 9, Slide 15)",
          steps: [
            "1. Alice computes Y_A = alpha^(X_A) mod q and sends Y_A toward Bob; Darth intercepts Y_A.",
            "2. Darth generates X_D1, X_D2 and computes Y_D1 = alpha^(X_D1) mod q, Y_D2 = alpha^(X_D2) mod q.",
            "3. Darth sends Y_D2 to Alice (pretending to be Bob) and sends Y_D1 to Bob (pretending to be Alice).",
            "4. Bob computes Y_B = alpha^(X_B) mod q and sends Y_B toward Alice; Darth intercepts Y_B.",
            "5. Alice & Darth both compute K2 = (Y_D2)^(X_A) mod q = (Y_A)^(X_D2) mod q.",
            "6. Bob & Darth both compute K1 = (Y_D1)^(X_B) mod q = (Y_B)^(X_D1) mod q.",
            "7. Darth now decrypts Alice's traffic using K2, reads/alters it, and re-encrypts it to Bob using K1."
          ]
        },
        examTip: "In a Diffie-Hellman MiTM exam question, always explicitly state: (1) WHY it works (no authentication), (2) the TWO separate keys K2 (Alice-Darth) and K1 (Bob-Darth), and (3) HOW to stop it (digital signatures & public-key certificates).",
        commonMistakes: "Thinking Darth shares ONE key with both Alice and Bob: Darth actually establishes TWO distinct keys (K2 with Alice and K1 with Bob)."
      }
    ]
  },
  {
    id: "lec-10",
    number: "Lecture 10",
    title: "Cryptographic Hash Functions (Part I: Properties & Message Authentication)",
    sourceFile: "9-Hash-DES-CEN451-BSE-S2026-24112026-104923am.pptx",
    slideCount: 16,
    overview: "Introduces cryptographic hash functions, variable-to-fixed mapping with padding and length field, one-way and collision-free security properties, message authentication, the unprotected hash MiTM attack, and Message Authentication Usages I through IV.",
    topics: [
      {
        id: "L10-1",
        title: "Hash Function Overview, Structure, Security Properties, and Applications",
        slideRefs: "Lecture 10, Slides 2-5",
        definition: "A cryptographic hash function H accepts a variable-length block of data M (typically padded with padding and a length field P, L to a fixed block multiple, e.g., 1024 bits) and produces a fixed-size hash value (message digest) h = H(M). Its principal objective is data integrity: changing even a single bit in M changes h with high probability. A cryptographic hash function must satisfy: (1) One-way property (Preimage Resistance): computationally infeasible to find any input data mapping to a given hash value; (2) Collision-free property (Collision Resistance): computationally infeasible to find two distinct inputs mapping to the same hash value (along with Second-Preimage Resistance covered in Lecture 11).",
        romanUrdu: "Cryptographic hash function ek digital fingerprint machine ki tarah hai jo kisi bhi size ke message M (chahe ek word ho ya poori 4 GB file) ko le kar ek fixed-size output h = H(M) banata hai (jise hash value ya message digest kehte hain). Hash ka buniyadi maqsad Data Integrity hai: message mein ek bhi bit change hui toh poora hash value badal jayega. Isay encrypt/decrypt nahi kaha jata kyunke hash ONE-WAY hota hai: hash se wapas original message nahi nikala ja sakta! Hash ki do buniyadi security shartein hain: One-way (given h, M dhoondhna impossible) aur Collision-free (do alag messages M1 != M2 jin ka H(M1) = H(M2) ho dhoondhna impossible).",
        analogy: "A hash function is like turning a basket of fruit into a unique chemical fingerprint (or Stallings' meat-grinder diagram): any tiny change in ingredients completely alters the fingerprint, and you can never reconstruct the whole fruit back from the ground output.",
        keyPoints: [
          "Principal objective: Data Integrity.",
          "Input/Output: Variable-length input M (+ padding P and length field L to integer multiple of block size, e.g., 1024 bits) -> Fixed-size hash h = H(M).",
          "Core Properties (Slide 4 + Lec 11 Slide 3): Preimage Resistance (one-way), Second-Preimage Resistance (given M1, cannot find M2 != M1 with H(M2)=H(M1)), Collision Resistance (cannot find ANY M1 != M2 with H(M1)=H(M2)), and Deterministic (same input always gives same hash).",
          "Four Core Applications (Slide 5): (1) Message authentication, (2) One-way password file (used by most OS), (3) File intrusion detection (FIM), (4) Virus detection."
        ],
        mechanism: {
          title: "Variable-to-Fixed Hash Compression (Slide 3)",
          steps: [
            "1. Take variable-length message M.",
            "2. Append padding (P) and original message length field (L) so total length is an integer multiple of block size (e.g., 1024 bits).",
            "3. Feed padded blocks sequentially into compression function H.",
            "4. Output fixed-length hash value h = H(M)."
          ]
        },
        examTip: "Always emphasize that a hash function uses NO secret key by itself and is ONE-WAY (irreversible), which fundamentally distinguishes it from encryption.",
        commonMistakes: "Calling hashing 'one-way encryption' or claiming you can 'decrypt a hash': hashing has no decryption operation."
      },
      {
        id: "L10-2",
        title: "Message Authentication and the Unprotected Hash MiTM Vulnerability",
        slideRefs: "Lecture 10, Slides 6-10",
        definition: "Message authentication verifies that received data are exactly as sent (message integrity), where the hash value is referred to as a message digest. In a naive unprotected setup, Alice sends data || H(data) and Bob recomputes H(data') to compare. However, because H is publicly known, an active Man-in-the-Middle attacker (Darth) can intercept data || H(data), replace data with forged data', compute a brand-new matching H(data'), and send data' || H(data') to Bob, causing Bob's comparison to pass. Therefore, the hash value MUST be protected using a secret key or shared secret.",
        romanUrdu: "Jab hash function message authentication ke liye use hota hai toh uske output ko 'message digest' kehte hain. Basic mechanism yeh hai ke Alice message ke sath H(message) bhejti hai aur Bob receive kar ke khud dobara H(message) nikal kar compare karta hai. Lekin agar hash ko bina protection (bina secret key) ke bheja jaye, toh raste mein baitha attacker Darth message ko badal kar data' bana dega, khud naya H(data') calculate karega (kyunke hash algorithm H sab ko pata hota hai!), aur Bob ko data' || H(data') bhej dega. Bob ka COMPARE match ho jayega aur woh dhoka kha jayega! Isi liye hash value ko protect karna laazmi hai (Usages I se IV tak).",
        analogy: "Writing a parcel's weight in pencil on the outside of an unlocked box only catches accidental damage; a thief can swap the gold inside for bricks and simply erase and rewrite the new weight on the box.",
        keyPoints: [
          "Message digest: hash value used specifically for message authentication.",
          "Unprotected hash catches ACCIDENTAL transmission errors, NOT an active Man-in-the-Middle attacker.",
          "Why MiTM succeeds on plain data || H(data): H is a public algorithm, so Darth can forge H(data') for any modified data'.",
          "Requirement (Slide 10): The hash code itself (or its input) must be cryptographically bound to a secret so an adversary cannot forge a valid matching hash."
        ],
        mechanism: {
          title: "Unprotected Hash vs. MiTM Attack (Slides 8-9)",
          steps: [
            "Normal check: Alice sends [data || H(data)] -> Bob computes H(received_data) -> COMPARE matches -> Integrity OK.",
            "MiTM Attack: Alice sends [data || H(data)] -> Darth intercepts -> creates forged data' and computes H(data') -> forwards [data' || H(data')] -> Bob computes H(data') == received H(data') -> Bob is DECEIVED!"
          ]
        },
        examTip: "A very common exam question is: 'Why is sending M || H(M) alone insufficient for message authentication?' Answer: Because H is public, a MiTM attacker can modify M to M' and recompute a matching H(M').",
        commonMistakes: "Assuming that because H is collision-resistant, an attacker cannot tamper with M || H(M); collision resistance stops finding M' with the SAME hash H(M), not replacing BOTH M and H(M) together!"
      },
      {
        id: "L10-3",
        title: "Message Authentication Hash Usages (Usage-I, Usage-II, Usage-III, Usage-IV)",
        slideRefs: "Lecture 10, Slides 11-15",
        definition: "To protect message authentication against MiTM attacks, four standard constructions combine a hash function H with either symmetric encryption E(K, .) or a shared secret value S: Usage-I sends E(K, [M || H(M)]) (providing user authentication, message authentication, and confidentiality); Usage-II sends M || E(K, H(M)) (providing authentication only with lower encryption overhead); Usage-III sends M || H(M || S) (providing authentication only with ZERO encryption by hashing M concatenated with un-transmitted shared secret S); Usage-IV sends E(K, [M || H(M || S)]) (adding confidentiality to Usage-III).",
        romanUrdu: "Hash ko MiTM attack se bachane ke chaar (4) standard tareeqe hain jo exam mein diagrams aur formulas ke sath poochhe jate hain. Usage-I: poore message aur hash dono ko secret key K se encrypt kar do E(K, [M || H(M)]): is se Confidentiality, User Auth aur Message Auth teeno milte hain. Usage-II: sirf chote se hash code ko encrypt karo M || E(K, H(M)): agar confidentiality nahi chahiye toh poora message encrypt karne ka processing burden bach jata hai. Usage-III: encryption bilkul use na karo, balkay Alice aur Bob ek shared secret S rakh lein aur M || H(M || S) bhejein; kyunke S network par nahi jata, attacker H(M' || S) nahi bana sakta! Usage-IV: Usage-III ke poore output ko key K se encrypt kar do E(K, [M || H(M || S)]) takay Confidentiality bhi mil jaye.",
        analogy: "Usage-I locks the letter and its wax seal inside a safe. Usage-II sends an open postcard with a tamper-proof locked seal. Usage-III uses an invisible secret watermark password S mixed into the checksum (no safe needed). Usage-IV puts Usage-III's watermarked letter inside a locked safe.",
        keyPoints: [
          "Usage-I: E(K, [M || H(M)]) -> Confidentiality + User Authentication + Message Authentication (highest cost: encrypts full M + H(M)).",
          "Usage-II: M || E(K, H(M)) -> Authentication ONLY (No confidentiality); reduces processing burden by encrypting only the short fixed-size hash.",
          "Usage-III: M || H(M || S) -> Authentication ONLY (No confidentiality, NO encryption at all); relies on un-transmitted shared secret S.",
          "Usage-IV: E(K, [M || H(M || S)]) -> Confidentiality + Authentication (adds symmetric encryption around Usage-III; note Slide 15 calls Usage-III 'Method-III')."
        ],
        mechanism: {
          title: "Master Summary of Hash Message Authentication Usages I-IV",
          table: {
            headers: ["Usage", "Transmitted Formula", "Encryption Used?", "Confidentiality?", "Authentication?"],
            rows: [
              ["Usage-I", "E(K, [M || H(M)])", "Yes (Full M + Hash)", "Yes", "Yes (User + Message)"],
              ["Usage-II", "M || E(K, H(M))", "Yes (Hash only)", "No", "Yes"],
              ["Usage-III", "M || H(M || S)", "No (Hash + Secret S)", "No", "Yes"],
              ["Usage-IV", "E(K, [M || H(M || S)])", "Yes (Full M + Hash)", "Yes", "Yes"]
            ]
          }
        },
        examTip: "Memorize the exact transmitted expression AND which two usages provide Confidentiality (I and IV) versus Authentication only (II and III), plus which usage uses ZERO encryption (Usage-III).",
        commonMistakes: "Claiming Usage-III provides confidentiality just because a shared secret S is used: M is still sent in plaintext alongside H(M || S)!"
      }
    ]
  },
  {
    id: "lec-11",
    number: "Lecture 11",
    title: "Cryptographic Hash Functions (Part II: Passwords, FIM, and Antivirus)",
    sourceFile: "10-Hash-DES-CEN451-BSE-S2026-25112026-095758am.pptx",
    slideCount: 8,
    overview: "Covers real-world security applications of cryptographic hash functions: one-way OS password files, password salting against rainbow tables, File Integrity Monitoring (FIM) with named enterprise tools, and hash-based antivirus malware signature detection.",
    topics: [
      {
        id: "L11-1",
        title: "One-Way Password Files",
        slideRefs: "Lecture 11, Slides 2-3",
        definition: "Operating systems do not store plaintext user passwords; instead, they store only the one-way cryptographic hash of each password. During registration, the OS computes H(P) (typically with a salt) and writes only the hash to the password file. During login, the user enters P', the system computes H(P'), and grants access if H(P') equals the stored hash. This provides breach protection, admin protection, and verification relying on preimage resistance, second-preimage/collision resistance, and determinism.",
        romanUrdu: "Operating systems kabhi aapka asli plaintext password save nahi karte, balkay uska one-way hash store karte hain. Registration ke waqt system H(P) nikal kar password file mein save kar deta hai. Login ke waqt aap jo password P' type karte hain, system uska H(P') nikal kar stored hash se match karta hai: agar barabar ho toh login grant ho jata hai. Iske teen bade fayde hain: agar database chori ho jaye (breach protection) toh attacker ko passwords nahi sirf hashes milte hain; system admins khud bhi users ke passwords nahi parh sakte (admin protection); aur deterministic hone ki wajah se verification foran ho jati hai.",
        analogy: "Instead of storing a spare copy of your house key at reception, the guard keeps only a plaster impression of the key's shadow: you can prove you hold the right key by matching its shadow, but stealing the shadow does not give a thief your key.",
        keyPoints: [
          "Registration: User enters P -> System computes H(P) (with salt) -> Only hash stored.",
          "Login: User enters P' -> System computes H(P') -> Compare H(P') == stored hash -> Grant/Deny.",
          "Operational benefits (Slide 3): Breach protection, Admin protection, Fast verification (for legitimate system).",
          "Three required hash properties (Slide 3): Preimage resistance (one-wayness: cannot recover P from H(P)), Second-preimage / Collision resistance (cannot find P' != P with H(P') = H(P)), Deterministic (same P always yields same hash).",
          "Supplementary Security Note: While Slide 3 notes fast verification as a benefit, modern production password storage intentionally uses slow/memory-hard KDFs (bcrypt, Argon2, PBKDF2) to slow down offline GPU brute-force attacks."
        ],
        mechanism: {
          title: "One-Way Password Registration & Login Flow",
          steps: [
            "Registration: Input P -> Generate unique salt -> Compute stored = salt || H(salt || P) -> Write to password file.",
            "Login: User submits P' -> Fetch user's stored salt and stored hash -> Recompute H(salt || P').",
            "Decision: If recomputed hash == stored hash, authenticate user; otherwise reject."
          ]
        },
        examTip: "Be able to tie each password security requirement to its exact hash property: Breach/Admin secrecy -> Preimage Resistance; Preventing fake password login -> Second-Preimage/Collision Resistance; Consistent login -> Determinism.",
        commonMistakes: "Saying the OS 'decrypts' the stored password to compare it with what the user typed: hashes are NEVER decrypted; the newly entered password is hashed and compared."
      },
      {
        id: "L11-2",
        title: "Password Salting and Rainbow Table Defense",
        slideRefs: "Lecture 11, Slide 4",
        definition: "A salt is a random value, unique per user, combined with the password prior to hashing using the construction stored = salt || H(salt || password). The salt is NOT secret and is stored in plaintext alongside the hash. Salting defeats precomputed rainbow table attacks and ensures that two users who choose the exact same password produce completely different stored hashes.",
        romanUrdu: "Agar do users ne same password 'pakistan123' rakha ho aur system bina salt ke H(password) save kare, toh dono ka hash bilkul identical hoga: aur attacker pehle se bani hui 'rainbow tables' (millions of common passwords ke precomputed hashes) se seconds mein password crack kar lega! Iska hal Salting hai: har user ke liye ek unique random value (salt) generate ki jati hai aur password ke sath jod kar hash kiya jata hai: stored = salt || H(salt || password). Salt koi secret nahi hota (woh hash ke sath hi save hota hai), lekin iske do bare fayde hain: (1) precomputed rainbow tables bekaar ho jati hain, aur (2) identical passwords ke hashes bilkul alag bante hain!",
        analogy: "Even if two students write the exact same secret essay, attaching each student's unique random roll number to the front before feeding it into the fingerprint machine makes their final fingerprints completely different.",
        keyPoints: [
          "Exact lecture storage formula (Slide 4): stored = salt || H(salt || password).",
          "Salt properties: Random, unique per user, NOT secret (stored alongside the hash).",
          "Defense 1: Defeats precomputed rainbow tables (attacker would need a separate rainbow table for every unique salt).",
          "Defense 2: Identical passwords across different users produce completely different hashes (hides duplicate passwords)."
        ],
        mechanism: {
          title: "Why Identical Passwords Produce Different Salted Hashes",
          steps: [
            "User A (password = 'qwerty', salt = '8f3a'): stored_A = '8f3a' || H('8f3a' || 'qwerty').",
            "User B (password = 'qwerty', salt = 'c91d'): stored_B = 'c91d' || H('c91d' || 'qwerty').",
            "Because inputs differ before hashing, H('8f3a' || 'qwerty') != H('c91d' || 'qwerty')."
          ]
        },
        examTip: "Always state that a salt is NOT secret (it is stored right next to the hash) and list BOTH benefits: defeats rainbow tables AND makes identical passwords produce distinct hashes.",
        commonMistakes: "Claiming a salt must be kept secret like an encryption key, or confusing salt (unique per user, public) with a pepper (global secret)."
      },
      {
        id: "L11-3",
        title: "File Intrusion Detection / File Integrity Monitoring (FIM) and Real Tools",
        slideRefs: "Lecture 11, Slides 5-6",
        definition: "File Intrusion Detection, also called File Integrity Monitoring (FIM), uses cryptographic hash functions as file fingerprints to detect unauthorized modifications to critical files (system binaries, configuration files, web pages). It operates in three phases: (1) Baseline: compute and securely store hashes of critical files when the system is known-clean; (2) Scan: periodically recompute hashes of the same files; (3) Compare: compare new hashes against stored baseline hashes and raise an alert on any mismatch.",
        romanUrdu: "File Intrusion Detection (jise File Integrity Monitoring ya FIM bhi kehte hain) is baat ka pata lagata hai ke kahin kisi hacker ya malware ne aapki important system files, config files, ya web pages ko chhera toh nahi. Iske teen simple phases hain: (1) Baseline: jab system bilkul clean ho, sab ahem files ka hash nikal kar safe database mein store kar lo; (2) Scan: baad mein dobara unhi files ka hash calculate karo; (3) Compare: agar naya hash purane baseline hash se match na kare toh foran alert generate ho jata hai! Lecture mein named real-world tools zaroor yaad rakhein: Tripwire, AIDE, OSSEC, Wazuh, Windows System File Checker (SFC), aur software download checksums.",
        analogy: "Taking exact photographs of every painting in a museum before closing (Baseline), inspecting them each morning (Scan), and raising an alarm if even a single brushstroke has changed (Compare).",
        keyPoints: [
          "Three FIM phases (Slide 5): Baseline -> Scan -> Compare.",
          "Target files: system binaries, configuration files, web pages.",
          "Named Real-World FIM Tools (Slide 6): Tripwire (classic original that popularized FIM), AIDE (Advanced Intrusion Detection Environment, common open-source Linux FIM), OSSEC (Open Source HIDS SECurity) and Wazuh (monitoring platforms with FIM), Windows System File Checker / SFC (verifies Windows system files against known-good copies), and Software Download Checksums (verify downloaded files were not tampered with)."
        ],
        mechanism: {
          title: "FIM Three-Phase Detection Cycle",
          steps: [
            "Phase 1 (Baseline): On a known-clean system, compute h_orig = H(file) for every critical file and store in a protected baseline database.",
            "Phase 2 (Scan): At scheduled intervals or on file-change events, recompute h_now = H(file).",
            "Phase 3 (Compare): If h_now != h_orig, file modification is detected -> raise security alert."
          ]
        },
        examTip: "Memorize all 5 named tools/mechanisms from Slide 6 (Tripwire, AIDE, OSSEC, Wazuh, Windows SFC + download checksums): tool names are high-yield exam points.",
        commonMistakes: "Confusing FIM (detecting changes to YOUR OWN known-good files against a baseline) with Antivirus hash detection (matching unknown files against a blocklist of KNOWN-BAD malware hashes)."
      },
      {
        id: "L11-4",
        title: "Hash-Based Virus / Malware Detection",
        slideRefs: "Lecture 11, Slide 7",
        definition: "Antivirus software uses cryptographic hashes (typically SHA-256) for fast hash-based signature detection of known malware without re-analyzing file internals. Security analysts analyze malicious samples, compute their SHA-256 hashes, and publish them to a blocklist signature database shipped to clients or queried in the cloud. When a file is downloaded, opened, or scanned, the antivirus computes its hash and performs a blocklist lookup; a match immediately flags, quarantines, or deletes the file.",
        romanUrdu: "Antivirus software har file ka poora code bar-bar analyze karne ke bajaye tezi se malware pakarne ke liye hash-based signature detection use karta hai. Security researchers malware sample ko analyze kar ke uska hash (amooman SHA-256) nikalte hain aur 'known-bad' signature database (blocklist) mein daal dete hain. Jab aapke computer par koi file download ya open hoti hai, antivirus uska hash compute kar ke database mein lookup karta hai: agar match mil jaye toh file foran flag, quarantine ya delete ho jati hai.",
        analogy: "Border security checking travelers' fingerprints against an international 'Most Wanted' watchlist: an instant match stops a known criminal immediately without conducting a full background investigation.",
        keyPoints: [
          "Typical hash algorithm named in lecture: SHA-256.",
          "Four-step AV pipeline (Slide 7): (1) Analysts collect malware samples and compute hashes -> (2) Hashes added to known-bad Signature Database (client/cloud) -> (3) AV scans files on download/open/scan and computes their hashes -> (4) Blocklist lookup triggers Flag, Quarantine, or Delete.",
          "Supplementary Limitation: Because even a 1-bit change in a malware binary completely alters its SHA-256 hash, polymorphic/modified malware evades pure hash-based detection (requiring behavioral/heuristic analysis)."
        ],
        mechanism: {
          title: "Hash-Based Antivirus Detection Workflow (Slide 7)",
          steps: [
            "1. Analysts collect & analyze malware -> compute H(malware) (usually SHA-256).",
            "2. Publish hash into Known-Bad Signature Database (local updates or cloud).",
            "3. Client AV computes H(file) whenever a file is downloaded, opened, or scanned.",
            "4. Lookup H(file) in blocklist: if matched -> Flag, Quarantine, or Delete."
          ]
        },
        examTip: "Contrast FIM (allowlist/baseline of YOUR known-good files; alert on MISMATCH) with Antivirus hash detection (blocklist of KNOWN-BAD malware hashes; alert on MATCH).",
        commonMistakes: "Thinking a hash-based antivirus can detect brand-new (zero-day) or 1-bit-modified malware: if the exact hash is not in the blocklist, lookup fails."
      }
    ]
  },
  {
    id: "lec-12",
    number: "Lecture 12",
    title: "Simple Hash Functions: XOR and RXOR",
    sourceFile: "Hash-Functions-slides-29-37-16122026-102440am.pdf",
    slideCount: 9,
    overview: "Covers foundational non-cryptographic/simple block hash constructions from Slides 29-37 of the Hash Functions lecture: Bit-by-Bit XOR (Longitudinal Redundancy Check / LRC) and Rotated XOR (RXOR) with circular 1-bit shifts, including exact worked 8-bit binary examples.",
    topics: [
      {
        id: "L12-1",
        title: "Simple Hash Function: Bit-by-Bit XOR (Longitudinal Redundancy Check)",
        slideRefs: "Lecture 12 (PDF Pages 1-4 / Slides 29-32)",
        definition: "One of the simplest hash functions computes the bit-by-bit exclusive-OR (XOR) across all m input blocks of n bits each: C_i = b_{i1} XOR b_{i2} XOR ... XOR b_{im} for 1 <= i <= n, where b_{ij} is the i-th bit in the j-th block. This produces a simple parity bit for every bit position and is known as a Longitudinal Redundancy Check (LRC). For random data errors, the probability that an error leaves the hash unchanged is 2^-n; however, plain XOR is weak on predictably formatted data.",
        romanUrdu: "Simple hash functions samajhne ke liye sab se pehla tareeqa Bit-by-Bit XOR hai. Input data ko n-bit ke m blocks mein divide kar ke ek doosre ke neeche likh dein aur har bit column ka XOR le lein: C_i = b_{i1} XOR b_{i2} XOR ... XOR b_{im}. Yeh har bit position ke liye ek parity bit banata hai (agar column mein odd number of 1s hain toh output 1, even number of 1s hain toh output 0): isay Longitudinal Redundancy Check (LRC) kehte hain. Random data error ke liye hash unchanged rehne ki probability 2^-n hoti hai, lekin agar data predictably formatted ho (jaise ASCII text jahan sab bytes ka top bit 0 hota hai, ya do blocks ki order swap ho jaye), toh plain XOR kamzor pad jata hai!",
        analogy: "Stacking receipts in columns and checking whether each column sums to an even or odd digit: it catches a single stray typo, but swapping two entire rows or flipping two entries in the same column cancels out unnoticed.",
        keyPoints: [
          "Formula (Slide 29): C_i = b_{i1} XOR b_{i2} XOR ... XOR b_{im}, where 1 <= i <= n, m = number of n-bit blocks, b_{ij} = i-th bit in j-th block.",
          "Alternative name (Slide 32): Longitudinal Redundancy Check (LRC): produces a simple parity bit per bit position.",
          "Random error collision probability (Slide 32): 2^-n.",
          "Weakness (Slide 32): Less effective on predictably formatted data (e.g., ASCII text where bit positions have fixed patterns; also insensitive to block reordering because XOR is commutative).",
          "Source Discrepancy Note (PDF Page 3 / Slide 31): For the 6 input blocks (00111011, 11101101, 00101000, 00101011, 01011000, 11001110), Slide 31 prints hash value 01010011, but Bit 4 has only two 1s (1 XOR 0 XOR 0 XOR 0 XOR 1 XOR 0 = 0), so the mathematically verified XOR hash is 01000011."
        ],
        mechanism: {
          title: "Bit-Column Parity Rule for Plain XOR Hash",
          steps: [
            "1. Partition input into m blocks of n bits each (Stack Block 1 through Block m vertically).",
            "2. For each bit position i from 1 to n, count the number of '1' bits down column i.",
            "3. Set C_i = 1 if the count of 1s is ODD, and C_i = 0 if the count of 1s is EVEN.",
            "4. Concatenate C_1 C_2 ... C_n to obtain the n-bit hash value."
          ]
        },
        examTip: "Remember the three exam facts for Simple XOR Hash: (1) Also called Longitudinal Redundancy Check (LRC), (2) Unchanged-hash error probability = 2^-n, (3) Weak on predictably formatted data.",
        commonMistakes: "Miscounting the number of 1s in a bit column (the exact slip on Slide 31 Bit 4!), or confusing LRC with a cryptographically secure hash."
      },
      {
        id: "L12-2",
        title: "Simple Hash Function: Rotated XOR (RXOR)",
        slideRefs: "Lecture 12 (PDF Pages 5-8 / Slides 33-36)",
        definition: "Rotated XOR (RXOR) improves upon plain bit-by-bit XOR by performing a one-bit circular shift (left or right) on the running n-bit hash value before XORing each successive n-bit block. Procedure: (1) Initialize the n-bit hash value to all zeros; (2) For each successive n-bit block, rotate the current hash value left (or right) by 1 bit and XOR the block into the rotated hash value. This randomizing effect breaks up regularities in predictably formatted input data and makes the hash sensitive to block order.",
        romanUrdu: "Plain XOR ki kamzori (predictable formatting aur block order ka asar na hona) ko door karne ke liye RXOR (Rotated XOR) use kiya jata hai. Is mein bas ek simple step add hota hai: (1) Shuru mein n-bit hash value ko all zeros (00000000) set karo; (2) Har naye block ko XOR karne se pehle current hash value par 1-bit circular shift (Left ya Right: exam mein specify hota hai) lagao, aur phir us rotated hash ko next block ke sath XOR kar do! Circular shift ka matlab hai left-shift mein sab se left bit (MSB) ghoom kar sab se right (LSB) par aa jati hai (koi bit zaya nahi hoti). Is se input ki regularities randomize ho jati hain!",
        analogy: "Instead of stacking columns directly on top of each other (where column 1 only ever interacts with column 1), RXOR rotates the dial one notch after every block so bits from every column mix across all positions.",
        keyPoints: [
          "Initialization: Set n-bit running hash to all zeros (00...0).",
          "Per-block step: (a) Circularly rotate current hash left (or right) by 1 bit; (b) XOR the next n-bit block into the rotated hash.",
          "Benefit (Slide 33): Randomizes bit positions to overcome regularities in predictably formatted inputs (and breaks block-order commutativity).",
          "Worked Lecture Example (PDF Pages 6-8 / Slides 34-36, n = 8, Left-Shift on same 6 blocks): Initial 00000000 -> B1: 00111011 -> B2: 10011011 -> B3: 00011111 -> B4: 00010101 -> B5: 01110010 -> B6 Final Hash h = 00101010 (100% verified exact!)."
        ],
        mechanism: {
          title: "RXOR Circular Left-Shift Trace (Slides 34-36)",
          table: {
            headers: ["Block #", "Rotated Prev Hash (1-bit Left)", "Input Block", "New XOR Hash"],
            rows: [
              ["Block 1", "00000000", "00111011", "00111011"],
              ["Block 2", "01110110", "11101101", "10011011"],
              ["Block 3", "00110111 (MSB 1 wrapped to LSB!)", "00101000", "00011111"],
              ["Block 4", "00111110", "00101011", "00010101"],
              ["Block 5", "00101010", "01011000", "01110010"],
              ["Block 6", "11100100", "11001110", "00101010 (Final h)"]
            ]
          }
        },
        examTip: "Watch Block 3 carefully: when rotating 10011011 left by 1 bit, the leading '1' WRAPS around to the rightmost bit -> 00110111 (do NOT insert 0 like a logical shift!).",
        commonMistakes: "Performing a logical left shift (filling 0 at LSB) instead of a CIRCULAR left shift (wrapping MSB to LSB), or shifting AFTER the final block (you only shift BEFORE XORing each block, NOT after the last block!)."
      }
    ]
  }
];

window.CEN451_THEORY = [...THEORY_PART_1, ...THEORY_PART_2, ...THEORY_PART_3];
