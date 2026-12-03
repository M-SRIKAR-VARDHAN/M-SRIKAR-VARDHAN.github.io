/* =======================================================
   Srikar Vardhan — site data (single source of truth)
   Add a project or paper here and it appears everywhere.
   `repo` = GitHub repo name -> live star count is fetched.
   `featured: true` -> also shown on the home page.
   ======================================================= */
window.SITE = {
  githubUser: "M-SRIKAR-VARDHAN",

  // Headline facts. `count`/`suffix` animate; `live:'stars'` is
  // overwritten with the real total star count from the GitHub API.
  facts: [
    { count: 6, suffix: "", label: "peer-reviewed papers" },
    { html: "Published at <b>AACL-IJCNLP</b> &amp; <b>COLING</b>" },
    { count: 90, suffix: "+", label: "GitHub stars across projects", live: "stars" },
    { html: "B.Tech CSE, <b>NIT Silchar</b> (2026)" }
  ],

  projects: [
    // ---- Shipped to real users ----
    {
      section: "shipped", featured: true,
      title: "MAX Desktop Companion", shortTitle: "MAX",
      url: "https://apps.microsoft.com/detail/9PNMMDNHJW9J",
      repo: "MAX-Desktop-Companion", stars: 64, // live stars from repo; card still links to the Store
      desc: "A tiny space guardian that lives on your Windows desktop. 71 features across 8 categories, cheat codes, and pixel art. 150+ downloads on the Microsoft Store. Free, offline, zero data.",
      shortDesc: "A pixel-art desktop companion for Windows with 71 features across 8 categories. 150+ downloads on the Microsoft Store. Free, offline, zero data.",
      tags: ["Desktop", "Windows", "Game"],
      cta: "Microsoft Store →", ctaShort: "Get it on the Microsoft Store →"
    },
    {
      section: "shipped", featured: true,
      title: "Speech to Speech + Lip Sync", shortTitle: "Speech to Speech",
      repo: "speech-to-speech-with-lipsync", stars: 31,
      desc: "End-to-end speech-to-speech translation with voice cloning (RVC) and automatic lip-sync (Wav2Lip). Dub a video into another language in the original voice.",
      shortDesc: "Translate a video into another language in a cloned voice, with the lips re-synced to match.",
      tags: ["Voice AI", "RVC", "Wav2Lip", "Python"],
      cta: "GitHub →", ctaShort: "View on GitHub →"
    },
    {
      section: "shipped",
      title: "justplay", repo: "justplay",
      desc: "Seven small browser games. No signup, no install, just open and play. A reminder that I sweat the fun, frictionless front-end too.",
      tags: ["Web", "Games", "HTML"], cta: "GitHub →"
    },

    // ---- Models, NLP & speech ----
    {
      section: "models",
      title: "English ↔ Telugu NMT", repo: "eng-te-Transformer-NMT", stars: 3,
      desc: "A Transformer translation model built from scratch in PyTorch: custom tokenizer, training loop, inference, and evaluation. Aimed at a low-resource language pair.",
      tags: ["NMT", "PyTorch", "From scratch"], cta: "GitHub →"
    },
    {
      section: "models",
      title: "Live Translation & Captions", repo: "live_translation",
      desc: "Real-time captioning and translation that transcribes and translates speech as it is spoken.",
      tags: ["Speech", "Real-time", "Captions"], cta: "GitHub →"
    },
    {
      section: "models",
      title: "Real-time Face Recognition", repo: "Neural-network-for-real-time-face-recognition",
      desc: "A deep-learning face-recognition system that identifies people in real time from a neural network trained on a custom dataset.",
      tags: ["Computer Vision", "Neural Net"], cta: "GitHub →"
    },

    // ---- LLMs, RAG & agents ----
    {
      section: "llm", featured: true,
      title: "CircuitTier", repo: "circuit-tier-anon", starsLabel: "research",
      href: "research.html", // featured card on home points to the research page
      desc: "Interpretability-guided mixed-precision quantization. Decides per-component bit-widths from six interpretability signals. About 99% task accuracy at 3.84x compression on Gemma-2-2B.",
      shortDesc: "First-author paper in Findings of AACL-IJCNLP 2026: compress an LLM 3.84x while keeping about 99% of its task accuracy.",
      tags: ["LLM", "Quantization", "Interpretability"],
      cta: "Code & paper →", ctaShort: "Read the research →"
    },
    {
      section: "llm",
      title: "RAG Medical Chatbot", repo: "RAG-Medical-Chatbot",
      desc: "A retrieval-augmented assistant grounded in a medical knowledge base, so answers stay accurate and citeable instead of made up.",
      tags: ["RAG", "LLM", "Healthcare"], cta: "GitHub →"
    },
    {
      section: "llm",
      title: "Agentic AI for Excel", repo: "petavue_assesment",
      desc: "An AI agent that understands plain-language instructions and manipulates spreadsheets through Python: reading, transforming, and analyzing Excel data.",
      tags: ["Agents", "Python", "Automation"], cta: "GitHub →"
    },
    {
      section: "llm",
      title: "Emotion-aware RAG", repo: "emotion_rag_app",
      desc: "A retrieval-augmented app that factors emotional context into its responses for more human, situationally-aware replies.",
      tags: ["RAG", "Affective", "LLM"], cta: "GitHub →"
    }
  ],

  research: [
    {
      group: "first", year: "2026", flag: "First author",
      title: "CircuitTier: Multi-Signal Interpretability for Efficient Model Compression",
      authorsHtml: "<b>M. Srikar Vardhan</b>, et al.",
      venue: "Findings of AACL-IJCNLP 2026 · presented in Hengqin, China",
      summary: "A task-aware way to quantize large language models. Instead of compressing every component equally, CircuitTier fuses six interpretability signals to set per-component bit-widths, protecting the parts that matter for the task. On Gemma-2-2B for SQL generation it keeps about 99% of task accuracy at 3.84x compression, and the result holds across architectures, with 3.84x at 97.6% retention on Llama-3-8B.",
      links: [
        { label: "Code", href: "https://github.com/M-SRIKAR-VARDHAN/circuit-tier-anon" },
        { label: "Conference photos", href: "index.html#hengqin" }
      ]
    },
    {
      group: "first", year: "2026", flag: "First author",
      title: "Disentangling Direction and Magnitude in Transformer Representations",
      authorsHtml: "<b>M. Srikar Vardhan</b>, L. S. Teja",
      venue: "arXiv preprint, 2026 · A double dissociation through L2-matched perturbation analysis",
      summary: "An interpretability study that separates the direction and the magnitude of Transformer representations. Using L2-matched perturbations, it demonstrates a double dissociation between the two, clarifying which part actually carries task information inside the model.",
      links: [{ label: "arXiv", href: "https://arxiv.org/abs/2602.11169" }]
    },
    {
      group: "co", year: "2025", flag: "Co-author",
      title: "Fine-Grained Detection of AI-Generated Text Using Sentence-Level Segmentation",
      authorsHtml: "L. D. M. S. S. Teja, A. Yadagiri, P. Pakray, C. Chunka, <b>M. S. Vardhan</b>",
      venue: "Findings of IJCNLP-AACL 2025",
      summary: "Detecting AI-generated text at the sentence level rather than labeling a whole document, which allows much more precise attribution of which parts of a text were machine-written.",
      links: [{ label: "ACL Anthology", href: "https://aclanthology.org/2025.findings-ijcnlp.48/" }]
    },
    {
      group: "co", year: "2025", flag: "Co-author",
      title: "CNLP-NITS-PP at GenAI Detection Task 1: AI-Generated Text Using Transformer-Based Approaches",
      authorsHtml: "A. Yadagiri, S. T. Lekkala, <b>M. S. Vardhan</b>, P. Pakray, R. M. Krishna",
      venue: "1st Workshop on GenAI Content Detection (GenAIDetect), COLING 2025",
      summary: "A transformer-based system for the shared task on detecting machine-generated text.",
      links: [{ label: "ACL Anthology", href: "https://aclanthology.org/people/mangadoddi-srikar-vardhan/unverified/" }]
    },
    {
      group: "co", year: "2025", flag: "Co-author",
      title: "nits_teja_srikar at GenAI Detection Task 2: Distinguishing Human and AI-Generated Essays",
      authorsHtml: "S. T. Lekkala, A. Yadagiri, <b>M. S. Vardhan</b>, P. Pakray",
      venue: "1st Workshop on GenAI Content Detection (GenAIDetect), COLING 2025",
      summary: "Machine learning and transformer models to tell human-written essays apart from AI-generated ones.",
      links: [{ label: "ACL Anthology", href: "https://aclanthology.org/2025.genaidetect-1.30/" }]
    },
    {
      group: "co", year: "2025", flag: "Co-author",
      title: "CNLP-NITS-PP at GenAI Detection Task 3: Cross-Domain Machine-Generated Text Detection Using DistilBERT",
      authorsHtml: "S. T. Lekkala, A. Yadagiri, <b>M. S. Vardhan</b>, P. Pakray",
      venue: "1st Workshop on GenAI Content Detection (GenAIDetect), COLING 2025",
      summary: "A DistilBERT-based approach for detecting machine-generated text that generalizes across domains.",
      links: [{ label: "ACL Anthology", href: "https://aclanthology.org/2025.genaidetect-1.38/" }]
    }
  ]
};
