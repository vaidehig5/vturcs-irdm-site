/* ============ EDIT THIS FILE TO UPDATE THE SITE ============ */
const SITE = {

  /* Methodology wording. See the "reviewFlag" note below. */
  reviewText: "Two reviewers independently reviewed all 1,100 AI-drafted relevance labels using a three-level rubric (0–2). Inter-rater reliability was assessed using Cohen's kappa, and a third reviewer helped resolve disagreements.",
  reviewFlag: {
    show: false, // set to false to hide the banner once resolved
    text: "DRAFT, REMOVE BEFORE PUBLICATION. The descriptions of the review process do not fully agree. The poster and project brief say two reviewers each reviewed all 1,100 labels, with a third reviewer resolving disagreements. The abstract says two team members reviewed the labels, inter-rater reliability was measured on independently rated overlapping pairs, and the reliability sample was limited in size. Your brief also mentions that reported means use labels reviewed in separate, non-overlapping batches. Please decide which is accurate and rewrite the line above."
  },

  /* Primary results (exact values). */
  metrics: ["nDCG@5", "Precision@5", "Recall@5"],
  methods: ["BM25", "Semantic", "Hybrid"],
  results: { // order matches methods: BM25, Semantic, Hybrid
    "nDCG@5":      [0.4852, 0.8079, 0.6228],
    "Precision@5": [0.3083, 0.4417, 0.3917],
    "Recall@5":    [0.4608, 0.7192, 0.6326]
  },
  benchmark: [ // exploratory benchmark, nDCG@5
    { method: "BM25", value: 0.5820 },
    { method: "Semantic", value: 0.8649 },
    { method: "Hybrid", value: 0.8320 }
  ],

  /* WEEKLY DELIVERABLES: add one block per week. Order does not matter;
     the page sorts by week number, newest first.
     pdf: put the path, e.g. "files/week-03.pdf". Leave "" to show "Coming soon". */
  deliverables: [
    { week: 2, title: "PLACEHOLDER: Week 2 deliverable title", description: "Replace with a short description.", date: "", pdf: "" },
    { week: 1, title: "Week 1 deliverable", description: "", date: "", pdf: "https://docs.google.com/presentation/d/1YgjtSiwEow1-OY89napFoxyH4cW3BmEKPD1HMoEUfRE/edit?usp=sharing" }
  ],

  /* RESOURCES: url "" = shown as a disabled placeholder. */
  paperUrl: "Evaluating Keyword-Based vs. Semantic Retrieval 1.pdf",
  resources: [
    { title: "Research Paper", description: "Full paper (PDF).", url: "Evaluating Keyword-Based vs. Semantic Retrieval 1.pdf", label: "Open PDF" },
    { title: "Research Poster", description: "Symposium poster (PDF).", url: "image.png", label: "Open PDF" },
    { title: "GitHub Repository", description: "Code and datasets.", url: "https://github.com/VTURCS/IRDM", label: "View on GitHub" },
    { title: "Weekly Deliverables", description: "Progress reports by week.", url: "#progress", label: "Jump to timeline" },
    { title: "Additional Publications", description: "Future placeholder.", url: "", label: "Coming soon" }
  ],

  /* TEAM: bio, photo, email, link are optional. Leave "" to hide. */
  team: [
    { name: "John Surles", role: "Researcher", bio: "", photo: "", email: "", link: "" },
    { name: "Vaidehi Gupta", role: "Researcher", bio: "", photo: "", email: "", link: "" },
    { name: "Sai Lalit Chandra Kakumani", role: "Researcher", bio: "", photo: "", email: "", link: "" },
    { name: "Sandilya Kavuru", role: "Researcher", bio: "", photo: "", email: "", link: "" }
  ],
  mentor: { name: "Dr. Onyeka Emebo", role: "Faculty Mentor", affiliation: "Virginia Tech Undergraduate Research in Computer Science (VTURCS)" }
};
