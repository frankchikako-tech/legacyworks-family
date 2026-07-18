/* ============================================================================
   FAMILIES DATA — the only file you edit to add or enrich a family.

   Every field except familyName + films is OPTIONAL. Leave anything out and
   that part of the page simply doesn't render — so a family can be as rich or
   as simple as their content allows.

   ── ADD A FAMILY ─────────────────────────────────────────────────────────
   1. Copy the block below, paste it in, change the values.
   2. The KEY ("linton") becomes the subdomain: linton.legacyworks.studio
   3. Commit + push, then add that subdomain in Cloudflare → Custom domains.

   ── FIELDS ───────────────────────────────────────────────────────────────
   familyName   (required) e.g. "Linton"  ->  "The Linton Family Archive"
   subject      the person the story is about, e.g. "Mohammed"
   years        life span or era, e.g. "1938 – 2024"  (shown under the name)
   visibility   "private" (noindex + badge) or "public". THE FAMILY CHOOSES.
                Default to "private" unless they've said otherwise.
   portrait     URL of a portrait photo for the opening (optional).
                If omitted, an elegant monogram is shown instead.
   intro        1–3 short paragraphs introducing the person. Use \n\n between
                paragraphs. Plain text.
   quote        { text, attrib } — a line in their own words, shown large.
   films        (required) array — for each:
                  id       YouTube ID (MUST be Unlisted or Public, not Private)
                  title    e.g. "The Story of Mohammed"
                  chapter  short label, e.g. "Chapter One" (optional)
                  desc     one or two lines (optional)
                  date     e.g. "July 2026" (optional)
                  vertical true for Shorts / 9:16 (optional)
   gallery      array of photo URLs — a quiet photo strip (optional).
   timeline     array of { year, event } — a life timeline (optional).
   closing      a final line, e.g. a family motto (optional).
   ============================================================================ */

window.LW_FAMILIES = {


  /* ================================================================
     MIKE — DEMO ENTRY (show Mike what the archive looks/feels like)
     Safe public facts only; growth %, exact dates, board seats left
     out on purpose — a demo should feel moving, not read like a bio.
     ⚠ CHECK BEFORE SHOWING: this says his brother is JOSH (CIO);
     earlier notes said "Sam Linton". Confirm and edit. Films are the
     unlisted videos we have permission for, as placeholders.
     Subdomain: mike.legacyworks.studio
     ================================================================ */
  "mike": {
    familyName: "Linton",
    subject: "Mike Linton",
    years: "A life in building things that last",
    visibility: "private",
    portrait: "",
    intro:
      "Every family has a story of how it came to be \u2014 the risks taken, the values passed down, the work built by one generation and carried by the next.\n\n" +
      "This is that story for the Lintons: from a company started in Salt Lake City in 1983, to the family who still runs it together today. Told the way it should be \u2014 in their own voices, kept for the generations still to come.",
    quote: {
      text: "The things that matter most are the ones you pass on \u2014 the values, the work, the stories. Everything else is just the paperwork.",
      attrib: "The Linton family"
    },
    films: [
      { id: "TTyXqcpI1JY", chapter: "The featured story", title: "A life, in his own words", desc: "A story told first-hand, set to the photographs that marked the years. (Demo placeholder \u2014 replace with Mike\u2019s own recording.)", date: "2026", vertical: false },
      { id: "Qu8vU9fs4SU", chapter: "A moment", title: "The stories we almost lost", desc: "The kind of memory that only surfaces when someone finally sits down and asks.", date: "2026", vertical: true },
      { id: "k3F27M_vyEw", chapter: "A reflection", title: "On writing it down before it\u2019s gone", desc: "Why the stories worth keeping are the ones we so often mean to record, and don\u2019t.", date: "2026", vertical: true }
    ],
    gallery: [],
    timeline: [
      { year: "1983", event: "VLCM is founded in Salt Lake City, Utah \u2014 the beginning of a family enterprise." },
      { year: "The early years", event: "The company grows from its Utah roots into one of the region\u2019s trusted technology names." },
      { year: "2020", event: "Mike steps fully into leadership as CEO, carrying forward what his father built." },
      { year: "Today", event: "Still a family business \u2014 run alongside his brother Josh, guided by the values passed down from his father, Rich." }
    ],
    closing: "The story continues."
  },

  /* ---------------------------------------------------------------- */
  "linton": {
    familyName: "Linton",
    subject: "Mohammed",
    years: "A life, in his own words",
    visibility: "private",
    portrait: "",   // add a portrait URL here when you have one
    intro:
      "Some stories live only in the person who carried them \u2014 until someone thinks to ask. " +
      "These are Mohammed\u2019s, told in his own voice, set beside the photographs that marked the years.\n\n" +
      "They are kept here for his family, and for the family still to come, who will one day want to hear him.",
    quote: {
      text: "The things you don\u2019t write down are the first to go. Sit with the people you love, and ask.",
      attrib: "From the recordings"
    },
    films: [
      {
        id: "TTyXqcpI1JY",
        chapter: "The featured story",
        title: "The Story of Mohammed",
        desc: "A life told in his own words, set to the photographs that shaped it.",
        date: "July 2026",
        vertical: false
      },
      {
        id: "Qu8vU9fs4SU",
        chapter: "A moment",
        title: "Vicki\u2019s high school heartbreak",
        desc: "A memory she had never shared with the family before.",
        date: "July 2026",
        vertical: true
      },
      {
        id: "8exrChhusCM",
        chapter: "Together",
        title: "Vicki & Danielle",
        desc: "Mother and daughter, in their own words.",
        date: "July 2026",
        vertical: true
      },
      {
        id: "k3F27M_vyEw",
        chapter: "A reflection",
        title: "Richard\u2019s regret about not journaling",
        desc: "On the stories he wishes he had written down.",
        date: "July 2026",
        vertical: true
      }
    ],
    gallery: [],   // add photo URLs to show a photo strip
    timeline: [],  // add { year:"1952", event:"..." } entries for a life timeline
    closing: "Every life remembered."
  },

  /* ---------------------------------------------------------------- */
  /* TEMPLATE — copy for each new family, rename the key:
  "smith": {
    familyName: "Smith",
    subject: "Eleanor",
    years: "1938 \u2013 2024",
    visibility: "private",
    portrait: "https://.../eleanor.jpg",
    intro: "First paragraph.\n\nSecond paragraph.",
    quote: { text: "Something she always said.", attrib: "Eleanor" },
    films: [
      { id: "YOUTUBE_ID", chapter: "Chapter One", title: "Early years", desc: "...", date: "2026", vertical: false }
    ],
    gallery: ["https://.../photo1.jpg", "https://.../photo2.jpg"],
    timeline: [
      { year: "1938", event: "Born in \u2026" },
      { year: "1961", event: "Married \u2026" }
    ],
    closing: "In loving memory."
  },
  */

};