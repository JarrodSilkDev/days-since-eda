// ================================================================
//  OFFICIAL FISHING POLE INCIDENT REGISTER
//  Add a new entry every time Eda is caught in combat holding a fishing pole.
//  The page always counts from the most recent date, so order doesn't matter.
//
//  date:        "YYYY-MM-DDTHH:MM" (local time). Date-only "YYYY-MM-DD" also works.
//  approx:      optional - true if the date is a best guess
//  location:    dungeon / raid / zone (plus key level if you want)
//  encounter:   optional - the boss or pull it happened on
//  witnesses:   who saw it happen
//  summary:     what happened, in the most dramatic words available
//  outcome:     optional - wipe? deaths? a damage meter screenshot that will never be forgotten?
// ================================================================

window.INCIDENTS = [
  {
    date: "2026-11-30T06:00",
    location: "Stranglethorn Vale",
    encounter: "Fishing tournament",
    witnesses: ["Thelast Spork"],
    summary: "Eda was at the fishing tournament in Stranglethorn Vale when combat broke out, and she went into it with her fishing pole still equipped. To be fair, it was 6am.",
    outcome: ""
  },
  {
    date: "2026-11-23",
    approx: true,
    location: "Scarlet Monastery",
    encounter: "",
    witnesses: ["Silky Mage", "Linnea Petalcake", "Aleara Bloodleaf", "Xero Sunset"],
    summary: "The first recorded incident. Eda took on Scarlet Monastery with a fishing pole equipped, in front of a full party.",
    outcome: ""
  }
];
