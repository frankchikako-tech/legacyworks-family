/* ============================================================================
   FAMILIES DATA — the only file you edit to add a new family.

   HOW TO ADD A FAMILY:
   1. Copy a block below, paste it in, change the values.
   2. The KEY (e.g. "linton") becomes their subdomain: linton.legacyworks.studio
   3. Commit + push. Cloudflare deploys in ~30s. That's it — no DNS work,
      because the wildcard *.legacyworks.studio already points here.

   FIELDS:
     familyName   Display name, e.g. "Linton"  -> "The Linton Family Archive"
     subject      Who the story is about, e.g. "Mohammed"
     intro        One or two sentences under the title.
     visibility   "private"  -> noindex, "shared by link only" badge
                  "public"   -> indexable, no privacy badge
                  THE FAMILY CHOOSES THIS. Default to "private" unless they
                  have explicitly said they're happy for it to be public.
     films        Array of videos. For each:
                    id        YouTube video ID (MUST be Unlisted or Public,
                              NOT Private — Private videos cannot embed)
                    title     e.g. "The Story of Mohammed"
                    desc      One line about it
                    date      e.g. "July 2026"
                    vertical  true for Shorts (9:16), false/omit for normal (16:9)
   ============================================================================ */

window.LW_FAMILIES = {

  /* ---------------------------------------------------------------- */
  "linton": {
    familyName: "Linton",
    subject: "Mohammed",
    intro: "The stories, the voice, and the memories \u2014 kept here for your family, for as long as your family wants them.",
    visibility: "private",
    films: [
      {
        id: "TTyXqcpI1JY",
        title: "The Story of Mohammed",
        desc: "A life told in his own words, set to the photographs that shaped it.",
        date: "July 2026",
        vertical: false
      },
      {
        id: "Qu8vU9fs4SU",
        title: "Vicki\u2019s high school heartbreak",
        desc: "A moment she had never told the family before.",
        date: "July 2026",
        vertical: true
      },
      {
        id: "8exrChhusCM",
        title: "Vicki & Danielle",
        desc: "Mother and daughter, in their own words.",
        date: "July 2026",
        vertical: true
      },
      {
        id: "k3F27M_vyEw",
        title: "Richard\u2019s regret about not journaling",
        desc: "On the stories he wishes he\u2019d written down.",
        date: "July 2026",
        vertical: true
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  /* TEMPLATE — copy this block for each new family, rename the key.
  "smith": {
    familyName: "Smith",
    subject: "Eleanor",
    intro: "The stories, the voice, and the memories \u2014 kept here for your family, for as long as your family wants them.",
    visibility: "private",
    films: [
      { id: "YOUTUBE_ID", title: "Title", desc: "One line.", date: "Month Year", vertical: false }
    ]
  },
  */

};
