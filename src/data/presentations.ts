/**
 * Talks: given, and scheduled.
 *
 * A presentation is a thing that happened in a room on a date, so each entry
 * records the event and audience, not just the file. `slug` is a public URL and
 * appears in the sitemap and in schema.org `@id` values; keep it stable.
 *
 * The deck itself is never rebuilt here. Self-contained decks live in
 * `public/decks/` and are served exactly as they were presented, which is the
 * only honest way to show a talk: a retyped deck is a different deck. The site
 * frames it, links it and describes it, and the frame is the part that follows
 * the site's design, not the slides.
 */

export type PresentationStatus = "upcoming" | "delivered";

export interface Handout {
  /** Path under `public/`. */
  href: string;
  title: string;
  /** What it is and what it is for, one line. */
  description: string;
  pages: number;
}

/**
 * Something someone said about the talk.
 *
 * `quote` is verbatim and nothing else ever goes in it. Most feedback after a
 * talk is remembered, not recorded, so `summary` carries it in my own words
 * and the page says which it is reading. Inventing the wording of a
 * compliment would make it worth less than not printing it.
 */
export interface TalkFeedback {
  /** Exact words, where there is a record of them. */
  quote?: string;
  /** Reported in my words, where there is not. */
  summary?: string;
  /**
   * The separate things they raised, where the feedback was a list of points
   * rather than a line. Also reported, not verbatim.
   */
  points?: string[];
  from: string;
  /** Their page, where they have one. */
  fromUrl?: string;
  /** Their relationship to the work: "Faculty advisor". */
  role?: string;
  /** Where it was said. */
  context?: string;
}

export interface Presentation {
  slug: string;
  title: string;
  /** One sentence. Listings, meta description, schema.org `description`. */
  description: string;
  /** The series or occasion: "Corps Conversation", "Guest lecture". */
  series: string;
  /** Who it was for. */
  audience: string;
  venue: string;
  /** ISO 8601, the date it is or was given. */
  date: string;
  /** Local time, as announced. Omitted once a talk is past. */
  time?: string;
  durationMinutes: number;
  status: PresentationStatus;
  /**
   * How the talk is published.
   *
   * `deck` is a self-contained HTML deck under `public/decks/`, served at its
   * own URL so it can be opened straight into a projector. `pdf` and `images`
   * exist because not every talk will have been built this way; add the
   * rendering for one when the first talk needs it.
   */
  media:
    | {
        kind: "deck";
        href: string;
        slides: number;
        aspect: "16:9" | "4:3";
        /**
         * What a deck puts in front of the slide number in its address bar:
         * "s" for `#s9`, "" for `#9`. Each deck was written separately and
         * they do not agree, so the page reads this rather than claiming one
         * scheme for all of them.
         */
        hashPrefix: string;
      }
    | { kind: "pdf"; href: string; pages: number }
    | { kind: "images"; sources: { src: string; alt: string }[] };
  /** What someone should leave knowing. */
  takeaways: string[];
  handouts?: Handout[];
  /** What came back afterwards. */
  feedback?: TalkFeedback[];
  /** Longer framing, shown above the deck. */
  body: string[];
  tags: string[];
}

export const presentations: Presentation[] = [
  {
    slug: "ask-better-questions",
    title: "Ask better questions. Build the right thing.",
    description:
      "A Corps Conversation on requirements elicitation: why student teams build the wrong thing, what the research says about the mistakes they make, and how to run an interview that produces understanding rather than a filled-in form.",
    series: "Corps Conversation",
    audience: "Ball State Digital Corps",
    venue: "Ball State University, Muncie, Indiana",
    date: "2026-11-13",
    time: "3:00 PM",
    durationMinutes: 50,
    status: "upcoming",
    media: {
      kind: "deck",
      href: "/decks/ask-better-questions",
      slides: 18,
      aspect: "16:9",
      hashPrefix: "s",
    },
    takeaways: [
      "A requirement is a property the product must have, not a feature someone named.",
      "The mistakes student teams make at intake are documented and repeatable, which means they are avoidable.",
      "Who you are asking changes the question. There is no list that survives contact with a different stakeholder.",
      "Write down the question you asked, not just the answer you got.",
    ],
    handouts: [
      {
        href: "/decks/ask-better-questions/stakeholder-cards.pdf",
        title: "Stakeholder cards",
        description: "The role each participant plays in the Interview Lab, one card per person.",
        pages: 5,
      },
      {
        href: "/decks/ask-better-questions/analyst-scenario-cards.pdf",
        title: "Analyst scenario cards",
        description: "The brief the interviewing pair works from, deliberately underspecified.",
        pages: 5,
      },
      {
        href: "/decks/ask-better-questions/elicitation-worksheet.pdf",
        title: "Elicitation worksheet",
        description: "Where the pair records the questions they asked, not only the answers.",
        pages: 2,
      },
    ],
    body: [
      "Most of the projects I have watched go wrong did not go wrong in the build. They went wrong at intake, in the twenty minutes where everyone agreed what was being made and nobody wrote down what was actually said.",
      "This session is half argument and half practice. The first part is the case that requirements elicitation is a skill with a literature behind it: there is published work on the mistakes student teams make in their first client interviews, and the mistakes are specific, countable and familiar. The second part is the Interview Lab, where teams run an intake interview from a scenario card and have to produce the questions they asked.",
      "The deck is built to be presented, so it is published as it runs: arrow keys or click to advance, F for full screen, and the activity timer on the Interview Lab slide is live.",
    ],
    tags: ["Requirements", "Digital Corps", "Workshop"],
  },
  {
    slug: "accessibility-in-digital-documents",
    title: "Building accessibility into digital documents",
    description:
      "A Computer Science TechTalk on document accessibility: what \u201Ctagged\u201D actually means, why most course PDFs are not, and the tools I built to let faculty check and repair their own material.",
    series: "Computer Science TechTalk",
    audience: "Ball State Computer Science faculty, staff and students",
    venue: "Robert Bell 353, Ball State University, Muncie, Indiana",
    date: "2026-11-30",
    durationMinutes: 45,
    status: "delivered",
    media: {
      kind: "deck",
      href: "/decks/accessibility-in-digital-documents",
      slides: 22,
      aspect: "16:9",
      hashPrefix: "",
    },
    takeaways: [
      "A document can look completely correct and still read wrong: appearance and structure are two separate layers, and assistive technology only gets the second one.",
      "A heading is a role, not a size. Bold, large text is still a paragraph to a screen reader.",
      "The right alt text depends on why the image is there. The same figure needs a different description in lecture notes than in an exam.",
      "An untagged PDF cannot be repaired honestly after the fact. It has to be re-exported from the file it came from.",
      "A tool can draft a description and apply a fix, but it cannot know what a figure is being used to teach. That judgement stays with the instructor.",
    ],
    feedback: [
      {
        summary:
          "Complimented the accessibility work on the PDF side and said he liked it.",
        from: "Dr. Jay Bagga",
        role: "Faculty advisor, CS 499 independent study",
        context: "After the talk",
      },
      {
        summary:
          "Pushed on whether the tool outlives me: what is written down, who else can extend it, and who pays for the AI once it is not just me using it.",
        points: [
          "Document what the tool handles and which edge cases have been considered, and show how a WCAG guideline actually flows through it \u2014 whether the rules are hardcoded or defined so they can change.",
          "Write the setup steps a faculty member who did not build the tool would need in order to add a new guideline to it.",
          "Build for ten years out, when I am no longer the person maintaining it, rather than for the demo.",
          "Ground the comparison with existing tools in what it does differently in practice, not in philosophy.",
          "A personal API key has a quota. If every student at Ball State used this, someone has to pay for it \u2014 work out whether free models can do the job, or what would have to change for the tool to stay free.",
        ],
        from: "Dr. Adithya Kulkarni",
        fromUrl:
          "https://www.bsu.edu/academics/collegesanddepartments/computer-science/about/faculty-staff/faculty/kulkarniadithya",
        role: "Computer Science faculty, Ball State University",
        context: "Q&A after the talk",
      },
    ],
    body: [
      "This was the end-of-semester talk for a CS 499 independent study with Dr. Jay Bagga. The subject is the gap between a document that looks right and a document that reads right, and what it takes to close it on the scale of a whole course.",
      "The first half is the problem: the two layers every document has, what a screen reader actually receives, and the four things that go wrong most often \u2014 missing titles, headings that are only bold text, images with no description, and tables with no header row. The second half is what I built: one rule engine behind three faces, a Google Docs add-on, an editor and a batch Workbench that ranks a folder of course files by which one to fix first.",
      "It also covers the case the tool refuses to handle. An untagged PDF has no structure tree at all, and autotagging one means inventing the reading order; the Workbench says so and sends you back to the source file rather than producing a confident wrong answer.",
      "The deck is published as it was presented, so it runs here the way it ran in the room.",
    ],
    tags: ["Accessibility", "WCAG", "PDF", "Independent study"],
  },
];

export const presentationsNewestFirst = [...presentations].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export function presentationBySlug(slug: string): Presentation | undefined {
  return presentations.find((p) => p.slug === slug);
}
