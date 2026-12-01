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
    { week: 10, title: "Week 10", description: "", date: "", pdf: "https://drive.google.com/drive/folders/1xjvekoS5seI3C7QQslSuOqRQdn7OOQ64?usp=sharing" },
    { week: 9, title: "Week 9", description: "", date: "", pdf: "https://docs.google.com/document/d/1rI9Xdg_61GEk_DdAgkR9xm05RAWAXuJTFfmB7bma1ZU/edit?usp=drivesdk" },
    { week: 8, title: "Week 8", description: "", date: "", pdf: "https://virginiatech-my.sharepoint.com/:b:/g/personal/surlesjohn_vt_edu/IQC0vki8l1ytTqz0swscTYytAWKCRn9RHA3qvVYDMqVKj4Q?e=3NmNks" },
    { week: 7, title: "Week 7", description: "", date: "", pdf: "https://docs.google.com/document/d/1rQFFlAZ0wevfrx7x8oMdoDQs0SfeyspAV_Xn9i2EuEI/edit?tab=t.0#heading=h.1is72wjrf6vf" },
    { week: 6, title: "Week 6", description: "", date: "", pdf: "https://docs.google.com/document/d/148cEtdkrwmQw_zkjDQB-YlmtquTK71AH2zx_DewsBCk/edit?usp=drivesdk" },
    { week: 5, title: "Week 5", description: "", date: "", pdf: "https://drive.google.com/drive/folders/13MdnnJ-u0ySEwkVQGexJtu2s0ntXr6YQ?usp=sharing" },
    { week: 4, title: "Week 4", description: "", date: "", pdf: "https://docs.google.com/document/d/114BbD3QC8Ym8mRVpkLcoXhOqyxdzrhSKon7jKy_SW7w/edit?usp=drivesdk" },
    { week: 3, title: "Week 3", description: "", date: "", pdf: "https://docs.google.com/document/d/18ZNCcIHaFNFJzY2fiw59ac2YY_WzidD9rteShMH33OA/edit?usp=sharing" },
    { week: 2, title: "Week 2", description: "", date: "", pdf: "https://docs.google.com/document/d/1mEdm9LGzxnjRZSJipZW1KtIBuw11tQJSSsgs0z8rh-M/edit?usp=sharing" },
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
