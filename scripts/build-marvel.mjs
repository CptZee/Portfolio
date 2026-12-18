// US release date, approximate story year, IMDb number, title.
// A leading * marks optional films. Ties retain release order.
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const rows = `
20000714 2000 0120903 X-Men
20020503 2002 0145487 Spider-Man
20030502 2003 0290334 X2
20040630 2004 0316654 Spider-Man 2
20060526 2006 0376994 *X-Men: The Last Stand
20070504 2005 0413300 Spider-Man 3
20080502 2010 0371746 Iron Man
20080613 2011 0800080 The Incredible Hulk
20090501 1979 0458525 *X-Men Origins: Wolverine
20100507 2011 1228705 Iron Man 2
20110506 2011 0800369 Thor
20110603 1962 1270798 X-Men: First Class
20110722 1943 0458339 Captain America: The First Avenger
20120504 2012 0848228 The Avengers
20120703 2012 0948470 The Amazing Spider-Man
20130503 2012 1300854 Iron Man 3
20130726 2013 1430132 *The Wolverine
20131108 2013 1981115 Thor: The Dark World
20140404 2014 1843866 Captain America: The Winter Soldier
20140502 2014 1872181 The Amazing Spider-Man 2
20140523 1973 1877832 X-Men: Days of Future Past
20140801 2014 2015381 Guardians of the Galaxy
20150501 2015 2395427 Avengers: Age of Ultron
20150717 2015 0478970 Ant-Man
20160212 2016 1431045 Deadpool
20160506 2016 3498820 Captain America: Civil War
20160527 1983 3385516 X-Men: Apocalypse
20161104 2016 1211837 Doctor Strange
20170303 2029 3315342 Logan
20170505 2014 3896198 Guardians of the Galaxy Vol. 2
20170707 2016 2250912 Spider-Man: Homecoming
20171103 2017 3501632 Thor: Ragnarok
20180216 2016 1825683 Black Panther
20180427 2018 4154756 Avengers: Infinity War
20180518 2018 5463162 Deadpool 2
20180706 2018 5095030 Ant-Man and the Wasp
20190308 1995 4154664 Captain Marvel
20190426 2023 4154796 Avengers: Endgame
20190607 1992 6565702 *Dark Phoenix
20190702 2024 6320628 Spider-Man: Far From Home
20200828 2020 4682266 *The New Mutants
20210709 2016 3480822 Black Widow
20210903 2024 9376612 Shang-Chi and the Legend of the Ten Rings
20211105 2024 9032400 *Eternals
20211217 2024 10872600 Spider-Man: No Way Home
20220506 2024 9419884 Doctor Strange in the Multiverse of Madness
20220708 2025 10648342 Thor: Love and Thunder
20221111 2025 9114286 Black Panther: Wakanda Forever
20230217 2026 10954600 Ant-Man and the Wasp: Quantumania
20230505 2026 6791350 Guardians of the Galaxy Vol. 3
20231110 2026 10676048 The Marvels
20240726 2024 6263850 Deadpool & Wolverine
20250214 2027 14513804 Captain America: Brave New World
20250502 2027 20969586 Thunderbolts*
20250725 1964 10676052 The Fantastic Four: First Steps
20260731 2028 22084616 Spider-Man: Brand New Day
20261218 2028 21357150 Avengers: Doomsday
`.trim().split("\n").map(line => {
  const [date, year, number, ...words] = line.split(" ");
  const title = words.join(" ");
  const id = "tt" + number;
  assert.match(id, /^tt\d{7,8}$/);
  return {
    date, year: Number(year), optional: title.startsWith("*"),
    meta: {
      id, type: "movie", name: title.replace(/^\*/, ""),
      releaseInfo: date.slice(0, 4),
      released: new Date(date.replace(/(....)(..)(..)/, "$1-$2-$3")).toISOString(),
      poster: `https://images.metahub.space/poster/medium/${id}/img`,
      background: `https://images.metahub.space/background/medium/${id}/img`,
    },
  };
});
assert.equal(new Set(rows.map(row => row.meta.id)).size, rows.length);
const root = new URL("../public/addons/marvel/", import.meta.url);
mkdirSync(new URL("catalog/movie/", root), { recursive: true });
function save(path, data) {
  writeFileSync(new URL(path, root), JSON.stringify(data, null, 2) + "\n");
}
const catalogs = [];
for (const [key, label] of [["release", "Release date"], ["timeline", "Chronological"]]) {
  const sorted = rows.toSorted((a, b) =>
    (key === "timeline" && a.year - b.year) || a.date - b.date);
  for (const essentials of [false, true]) {
    const id = key + (essentials ? "-essentials" : "");
    catalogs.push({ id, type: "movie", name: label + (essentials ? " · Essentials" : " · Full") });
    const metas = sorted.filter(row => !essentials || !row.optional).map(row => row.meta);
    assert.equal(metas.some(m => m.id === "tt0376994"), !essentials);
    assert(metas.some(m => m.id === "tt1877832"));
    save("catalog/movie/" + id + ".json", { metas });
    console.log(id, metas.length);
  }
}
save("manifest.json", {
  id: "dev.ajmission.cielata.marvel",
  version: "1.0.1",
  name: "Featured · Marvel Movie Guide",
  description: "MCU, X-Men and Spider-Man. Essentials skips selected side stories and superseded X-Men events. Chronological uses approximate story years across separate universes and may spoil later releases.",
  resources: ["catalog"], types: ["movie"], catalogs,
});
