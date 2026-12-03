/*
  Published journal entries.
  Add new post objects here or use codegenerator.html to generate them.
*/
const posts = [
    {
    id: "do-you-know-how-dna-polymerase-detects-and-corrects-its-own-mistakes-while-copying-our-genetic-information",
    title: "Do you know how DNA polymerase detects and corrects its own mistakes while copying our genetic information?",
    excerpt: "#DNAReplication #Biochemistry #MolecularBiology #Enzymology #Genetics",
    content: "**Do you know how DNA polymerase detects and corrects its own mistakes while copying our genetic information?**\n\nIt sounds almost unbelievable, but DNA polymerase possesses a built-in molecular proofreading mechanism!\n\nDuring DNA replication, DNA polymerase synthesizes a new DNA strand in the 5′→3′ direction by forming phosphodiester bonds between incoming nucleotides.\n\nBut what happens when an incorrect nucleotide is incorporated?\n\nThis is where **3′→5′ exonuclease activity** comes into play.\n\nAn incorrect nucleotide distorts the geometry of the DNA–polymerase complex, allowing the newly synthesized strand to shift from the polymerase active site to a separate exonuclease active site.\n\nThere, the enzyme hydrolyzes the terminal phosphodiester bond, removing the mismatched nucleotide as a deoxynucleoside monophosphate (dNMP).\n\nThe corrected 3′-OH end then returns to the polymerase active site, and DNA synthesis resumes.\n\n**The chemistry behind it is equally fascinating:** Mg²⁺ ions facilitate phosphodiester bond hydrolysis through a two-metal-ion catalytic mechanism.\n\nThis proofreading mechanism can improve DNA replication fidelity by approximately 100–1,000-fold.\n\nSo, DNA polymerase does not simply copy genetic information; it also checks its own work at the molecular level.",
    category: "scientific post",
    date: "2026-04-11",
    readTime: "10 min read",
    featured: false,
    mediaType: "image",
    mediaUrl: "assets/images/journal/okj.jpeg",
    mediaAlt: "Diagram showing the DNA replication fork and DNA polymerase proofreading",
    mediaSource: "",
    link: ""
  } ,  {
    id: "okazaki-fragments-the-molecular-complexity-behind-discontinuous-dna-replication",
    title: "Okazaki Fragments: The Molecular Complexity Behind Discontinuous DNA Replication",
    excerpt: "#DNAReplication #OkazakiFragments #MolecularBiology #Biochemistry #GenomeIntegrity #CancerResearch",
    content: "Okazaki Fragments: The Molecular Complexity Behind Discontinuous DNA Replication\n\nDNA replication is a highly coordinated molecular process governed by the antiparallel nature of DNA and the 5′→3′ catalytic directionality of DNA polymerases.\n\nWhile the leading strand is synthesized continuously, the lagging strand is synthesized discontinuously in short DNA segments known as Okazaki fragments.\n\nBut how are these fragments converted into a continuous DNA strand?\n\nThe process, known as Okazaki fragment maturation, involves several specialized enzymes:\n\n- DNA Primase: Synthesizes RNA primers to initiate DNA synthesis.\n- DNA Polymerase δ: Extends Okazaki fragments through DNA synthesis and strand displacement.\n- FEN1 (Flap Endonuclease 1): Removes displaced RNA-containing 5′-flaps.\n- DNA2: Participates in processing longer flap intermediates.\n- PCNA: Coordinates polymerase activity and associated maturation proteins.\n- DNA Ligase I: Seals remaining nicks by forming phosphodiester bonds.\n\nIn eukaryotes, Okazaki fragments are typically 100–200 nucleotides long, whereas bacterial fragments are generally around 1,000–2,000 nucleotides.\n\nWhy does this matter?\n\nOkazaki fragment maturation is essential for maintaining genomic integrity. Defects in enzymes such as FEN1 and DNA ligase I can result in persistent DNA discontinuities, replication-associated DNA damage, and chromosomal instability.\n\nInterestingly, abnormalities in this pathway are also relevant to cancer biology, making the molecular machinery of Okazaki fragment processing an important subject of ongoing research.\n\nA fundamental question remains: How does the replisome coordinate multiple enzymes to ensure that millions of DNA fragments are accurately processed without compromising genome stability?\n\nUnderstanding this molecular coordination provides deeper insight into DNA replication fidelity, DNA repair, and cancer-associated genomic instability.\n\nSelected Reading:\n\nBalakrishnan, L. & Bambara, R. A. (2013). Okazaki Fragment Metabolism. Cold Spring Harbor Perspectives in Biology, 5, a010173.\n\nhttps://lnkd.in/gSRV_AJz",
    category: "Field note",
    date: "2026-12-03",
    readTime: "3 min read",
    featured: true,
    mediaType: "image",
    mediaUrl: "assets/images/journal/okj2.jpeg",
    mediaAlt: "Scientific illustration accompanying the note on Okazaki fragment maturation",
    link: ""
  }
];
