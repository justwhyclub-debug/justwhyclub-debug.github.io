/* Just Why Club – jediný zoznam filmov a príbehov. Číta ho archív (jwc.js) aj kino.
   Film, ktorý má "yt", sa automaticky objaví aj na tabuli kina.
   "poster" = YouTube ho na iných stránkach neprehrá, v kine je plagát s odkazom.
   "file": "jwc/film/x.mp4" = prehrá sa náš súbor (má prednosť). */
window.JWC_FILES = [
  { name: "Big Sun", title: "The Purpose of Creating", by: "Big Sun", yt: "mdVylPbhECQ", poster: "bigsun-poster", len: "4:33", date: "28 June 2025", place: "Mount Maunganui, New Zealand", ticket: "#E9B93B", img: "bigsun-ryan",
    cover: { t: ["BIG", "SUN"], k: "P.H.", p: ["MOUNT MAUNGANUI", "NEW ZEALAND"], c: ["37.64° S", "176.18° E"], y: ["2025", "4 MIN 33 S"] },
    kind: "Film", meta: "File 01 · The purpose of creating · Directed by Peter Hlinka",
    text: "Ryan M. Glover is a surfboard shaper, artist and novelist from Mount Maunganui, New Zealand. The film follows him from shaping to surfing, exploring the purpose and philosophy behind his work.",
    note: "why by hand?", who: ["Ryan M. Glover", "Shaper, artist, novelist"], face: "bigsun-portret", at: "50% 10%", credit: "Directed by Peter Hlinka<br>Stills by Marianna Jakubikova", photos: ["bigsun-doska", "bigsun-zastera", "bigsun-cervena", "bigsun-bruska", "bigsun-rad"] },
  { name: "TAO a river's flow", title: "TAO a River’s Flow", by: "Zack Mutton", yt: "borqVrOhAjA", len: "5:24", date: "20 October 2025", place: "Kaituna River, New Zealand", ticket: "#5E93C9", img: "tao-1",
    cover: { t: ["TAO", "A RIVER’S FLOW"], k: "Zack", p: ["KAITUNA RIVER", "NEW ZEALAND"], c: ["ZACK", "MUTTON"], y: ["2025", "5 MIN 24 S"] },
    kind: "Film", meta: "File 02 · Zack Mutton",
    text: "Zack Mutton is a world champion whitewater kayaker. The film returns to the Kaituna River, where he grew up and where his father built his first kayak, and follows him to Huka Falls.",
    note: "go with the flow", who: ["Zack Mutton", "Whitewater kayaker"], face: "tao-tvar", at: "50% 20%", credit: "Filmed and edited by Peter Hlinka<br>Stills by Marianna Jakubikova, Peter Hlinka", photos: ["tao-2", "tao-1", "tao-dvaja", "tao-zahrada", "tao-perej"] },
  { name: "Where Nothing Matters", title: "Where Nothing Matters", by: "Three skaters", yt: "BA7Ci0vsWJg", len: "4:05", date: "24 December 2025", place: "Mount Maunganui, New Zealand", ticket: "#E2683C", img: "skate-1",
    cover: { t: ["WHERE NOTHING", "MATTERS"], k: "NZ", p: ["MOUNT MAUNGANUI", "NEW ZEALAND"], c: ["37.64° S", "176.18° E"], y: ["2025", "4 MIN 05 S"] },
    kind: "Film", meta: "File 03 · Mount Maunganui · Directed by Peter Hlinka",
    text: "A short story about a special place in the small town of Mount Maunganui, where Cale, Bodhi and Georgie are connected by the same passion: skateboarding.",
    note: "why skate?", who: ["Cale, Bodhi, Georgie", "Skaters"], face: ["nothing-cale", "nothing-bodhi", "nothing-georgie"], at: "50% 50%", credit: "Filmed and edited by Peter Hlinka", photos: ["nothing-traja", "nothing-cale-skok", "nothing-tlapka", "nothing-lavicka", "nothing-bodhi-rampa"] },
  { name: "Masters of Siapo", title: "Masters of Siapo", by: "The Salu family", yt: "5wKOxOJXpy8", len: "3:25", date: "28 September 2026", place: "Savai’i, Samoa", ticket: "#7FB08A", img: "samoa-2",
    cover: { t: ["MASTERS", "OF SIAPO"], k: "Salu", p: ["VAILOA, SAVAI’I", "SAMOA"], c: ["THE SALU", "FAMILY"], y: ["2026", "3 MIN 25 S"] },
    kind: "Film", meta: "File 04 · The Salu family, Samoa",
    text: "For the Salu family, siapo has travelled through three generations, from one pair of hands to the next. The film follows them in their village of Vailoa and the knowledge that connects them.",
    note: "from hand to hand", who: ["The Salu family", "Siapo makers, three generations"], face: ["siapo-babicka", "siapo-dcera", "siapo-vnucka"], at: "50% 50%", credit: "Directed, filmed and edited by Peter Hlinka<br>Creative direction by Vashti Latu<br>Stills by Marianna Jakubikova", photos: ["siapo-rodina", "siapo-ruky", "samoa-1", "siapo-trieda", "siapo-dvor"] }
];
window.JWC_FILES.forEach(function (f) { f.film = f.yt ? "https://www.youtube.com/watch?v=" + f.yt : ""; });
