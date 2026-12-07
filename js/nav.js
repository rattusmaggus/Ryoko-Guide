/*
 * Ryokko Guide - site navigation (single source of truth).
 *
 * TO CHANGE THE MENU: edit the MENU list below. Nothing else needs touching.
 *   [ "page.html", "Label", "<svg path markup>" ]                 -> a normal link
 *   [ "page.html", "Label", "<svg path markup>", "Group label", [ ...children ] ]
 *                                                                  -> a link with a sub-menu
 *   ... add  , true  after the children list to make the link a shortcut: it simply opens its
 *       first/chosen child page (e.g. New Mechanics opens Kaiju Fights) and has no page of its own.
 * Sub-menus can be nested (e.g. New Mechanics > Crafting > Manufacturing). A sub-menu is
 * only shown while you are on its parent page or on one of the pages inside it.
 * Paths are written from the site root (e.g. "new-mechanics/crafting/recipes.html"); the script
 * adds the "../" prefix for pages in subfolders.
 *
 * Each page just contains:
 *   <aside class="side" data-page="new-mechanics/crafting/recipes.html"></aside>
 *   <script src="../../js/nav.js"></script>
 * where data-page is that page's own path from the site root.
 */
(function () {
  var SITE_NAME = "Ryokko Guide to Yokai Realm";
  var SITE_TAGLINE = "Campaign rules";
  var HOME = "index.html";

  var MENU = [
  ["index.html", "Introduction", "<path d=\"M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z\"/><path d=\"M4 20a2 2 0 0 1 2-2h13v3H6a2 2 0 0 1-2-1z\"/>"],
  ["new-mechanics/kaiju-fights.html", "New Mechanics", "<path d=\"M12 3l8 4.5v9L12 21l-8-4.5v-9z\"/><path d=\"M12 12l8-4.5M12 12v9M12 12L4 7.5\"/>", "New Mechanics pages",
    [
      ["new-mechanics/kaiju-fights.html", "Kaiju Fights", "<path d=\"M2 20l4-8 3 3 3-11 3 11 3-3 4 8z\"/>"],
      ["new-mechanics/combo-attacks.html", "Combo Attacks", "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>"],
      ["new-mechanics/harvesting.html", "Harvesting", "<path d=\"M5 19C5 10 11 5 20 5c0 9-5 15-14 15z\"/><path d=\"M5 19l8-8\"/>"],
      ["new-mechanics/crafting.html", "Crafting", "<path d=\"M14 4l6 6-3 3-6-6z\"/><path d=\"M12 9l-8 8 3 3 8-8\"/>", "Crafting pages",
        [
          ["new-mechanics/crafting/manufacturing.html", "Manufacturing", "<path d=\"M14 4l6 6-3 3-6-6z\"/><path d=\"M12 9l-8 8 3 3 8-8\"/>"],
          ["new-mechanics/crafting/enchanting.html", "Enchanting", "<path d=\"M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5z\"/>"],
          ["new-mechanics/crafting/recipes.html", "Ryoko’s Crafting Recipes", "<path d=\"M9 4h6M10 4v6l-5 9h14l-5-9V4\"/>"]
        ]],
      ["new-mechanics/equipment-prostheses.html", "Equipment & Prostheses", "<circle cx=\"6\" cy=\"18\" r=\"2.5\"/><circle cx=\"18\" cy=\"6\" r=\"2.5\"/><path d=\"M8 16l8-8\"/><path d=\"M14 4h-4M20 10v4\"/>", "Equipment & Prostheses pages",
        [
          ["new-mechanics/equipment-prostheses/equipment.html", "Equipment", "<path d=\"M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z\"/>"],
          ["new-mechanics/equipment-prostheses/prostheses.html", "Prostheses", "<circle cx=\"6\" cy=\"18\" r=\"2.5\"/><circle cx=\"18\" cy=\"6\" r=\"2.5\"/><path d=\"M8 16l8-8\"/><path d=\"M14 4h-4M20 10v4\"/>"]
        ]],
      ["new-mechanics/weapon-masteries.html", "Advance Weapon Masteries", "<path d=\"M14 4h6v6L9 21l-3-3z\"/><path d=\"M5 19l-2 2M7 13l4 4\"/>", "Advance Weapon Masteries pages",
        [
          ["new-mechanics/weapon-masteries/performing-superior-strikes.html", "Performing Superior Strikes", "<path d=\"M4 20L16 4l4 4L8 20z\"/><path d=\"M13 7l4 4\"/>"],
          ["new-mechanics/weapon-masteries/ammunition.html", "Ammunition Mastery", "<path d=\"M5 4c8 2 13 8 14 16\"/><path d=\"M5 4v0M5 20L19 6\"/><path d=\"M15 6h4v4\"/>"],
          ["new-mechanics/weapon-masteries/finesse.html", "Finesse Mastery", "<path d=\"M20 4L6 18\"/><path d=\"M4 20l3-1-2-2z\"/><path d=\"M14 4h6v6\"/>"],
          ["new-mechanics/weapon-masteries/heavy.html", "Heavy Mastery", "<path d=\"M6 4h12l-1 6H7z\"/><path d=\"M12 10v10\"/><path d=\"M9 20h6\"/>"],
          ["new-mechanics/weapon-masteries/impact.html", "Impact Mastery", "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1\"/>"],
          ["new-mechanics/weapon-masteries/light.html", "Light Mastery", "<path d=\"M12 3v4M12 17v4M3 12h4M17 12h4\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"],
          ["new-mechanics/weapon-masteries/loading-reload.html", "Loading & Reload Mastery", "<path d=\"M4 9h12l4 3-4 3H4z\"/><path d=\"M8 9v6\"/>"],
          ["new-mechanics/weapon-masteries/pugilist.html", "Pugilist Mastery", "<path d=\"M7 11V7a2 2 0 0 1 4 0v4\"/><path d=\"M11 9a2 2 0 0 1 4 0v2\"/><path d=\"M7 11h10v5a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4z\"/>"],
          ["new-mechanics/weapon-masteries/reach.html", "Reach Mastery", "<path d=\"M4 20L20 4\"/><path d=\"M15 4h5v5\"/><path d=\"M3 21l2-2\"/>"],
          ["new-mechanics/weapon-masteries/scourge.html", "Scourge Mastery", "<path d=\"M4 20c2-6 6-2 8-8s4-6 8-8\"/><circle cx=\"20\" cy=\"4\" r=\"1.5\"/>"],
          ["new-mechanics/weapon-masteries/shield.html", "Shield Mastery", "<path d=\"M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z\"/>"],
          ["new-mechanics/weapon-masteries/thrown.html", "Thrown Mastery", "<path d=\"M4 18c4-10 10-12 16-12\"/><path d=\"M16 3l4 3-3 4\"/>"],
          ["new-mechanics/weapon-masteries/versatile.html", "Versatile Mastery", "<path d=\"M8 4v16M16 4v16\"/><path d=\"M8 12h8\"/>"]
        ]]
    ], true],
  ["player-options/races.html", "Player Options", "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4 4-6 8-6s8 2 8 6\"/>", "Player Options pages",
    [
      ["player-options/races.html", "Races", "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.5\"/><path d=\"M3 20c0-3.5 3-5 6-5s6 1.5 6 5M15 15c3 0 6 1 6 4\"/>", "Races pages", 
        [
          ["player-options/races/enkoh.html", "Enkoh", "<path d=\"M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9\"/>"],
          ["player-options/races/fuyoren.html", "Fuyoren", "<path d=\"M12 20c-5-2-7-6-7-11 4 0 7 2 7 6 0-4 3-6 7-6 0 5-2 9-7 11z\"/>"],
          ["player-options/races/hanamori.html", "Hanamori", "<circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M12 9.5C10 6 10 4 12 3c2 1 2 3 0 6.5zM14.5 12c3.5-2 5.5-2 6.5 0-1 2-3 2-6.5 0zM12 14.5c2 3.5 2 5.5 0 6.5-2-1-2-3 0-6.5zM9.5 12c-3.5 2-5.5 2-6.5 0 1-2 3-2 6.5 0z\"/>"],
          ["player-options/races/haniwa.html", "Haniwa", "<path d=\"M9 4h6v4l2 3v9H7v-9l2-3z\"/><path d=\"M10 12h.01M14 12h.01\"/>"],
          ["player-options/races/isetsu.html", "Isetsu", "<path d=\"M5 12c0-4 3-7 7-7M19 12c0-4-3-7-7-7\"/><path d=\"M8 12h8v4H8zM6 14l-2 5M18 14l2 5M9 16l-1 4M15 16l1 4\"/>"],
          ["player-options/races/kitsune.html", "Kitsune", "<path d=\"M4 4l5 3h6l5-3v8c0 4-3 8-8 8s-8-4-8-8z\"/><path d=\"M9 13h.01M15 13h.01\"/>"],
          ["player-options/races/oniborne.html", "Oniborne", "<path d=\"M7 11C5 8 5 5 6 3c2 1 4 3 4 6M17 11c2-3 2-6 1-8-2 1-4 3-4 6\"/><path d=\"M6 11c0 6 3 10 6 10s6-4 6-10z\"/>"],
          ["player-options/races/ryokido.html", "Ryokido", "<path d=\"M4 16a8 8 0 0 1 16 0z\"/><path d=\"M12 8v8M8 10l2 6M16 10l-2 6M6 19h3M15 19h3\"/>"],
          ["player-options/races/tatsumi.html", "Tatsumi", "<path d=\"M3 12c4-6 11-6 15 0-4 6-11 6-15 0z\"/><path d=\"M18 12l3-3v6z\"/>"],
          ["player-options/races/tengu.html", "Tengu", "<circle cx=\"10\" cy=\"12\" r=\"7\"/><path d=\"M14 12h8l-6 3\"/>"]
        ]],
      ["player-options/classes.html", "Classes", "<path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>", "Classes pages", 
        [
          ["player-options/classes/optional-class-features.html", "Optional Class Features", "<path d=\"M4 7h10M18 7h2M4 17h2M10 17h10\"/><circle cx=\"16\" cy=\"7\" r=\"2\"/><circle cx=\"8\" cy=\"17\" r=\"2\"/>"],
          ["player-options/classes/bender.html", "Bender", "<path d=\"M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0\"/>", "Bender pages", 
            [
              ["player-options/classes/bender/spell-list.html", "Bender Spell List", "<path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.5\" cy=\"6\" r=\"1\"/><circle cx=\"4.5\" cy=\"12\" r=\"1\"/><circle cx=\"4.5\" cy=\"18\" r=\"1\"/>"],
              ["player-options/classes/bender/disciple-of-ferocity.html", "Disciple of Ferocity", "<path d=\"M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 0-5 0-8z\"/>"],
              ["player-options/classes/bender/disciple-of-fusion.html", "Disciple of Fusion", "<circle cx=\"9\" cy=\"12\" r=\"5\"/><circle cx=\"15\" cy=\"12\" r=\"5\"/>"],
              ["player-options/classes/bender/disciple-of-fortification.html", "Disciple of Fortification", "<path d=\"M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z\"/>"],
              ["player-options/classes/bender/disciple-of-invigoration.html", "Disciple of Invigoration", "<path d=\"M3 12h4l2-5 4 10 2-5h6\"/>"]
            ]]
        ]],
      ["player-options/subclass/path-of-the-kaiju.html", "Subclass", "<circle cx=\"6\" cy=\"5\" r=\"2\"/><circle cx=\"18\" cy=\"19\" r=\"2\"/><circle cx=\"18\" cy=\"5\" r=\"2\"/><path d=\"M6 7v4a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3M18 7v2\"/>", "Subclass pages",
        [
          ["player-options/subclass/path-of-the-kaiju.html", "Barbarian: Path of the Kaiju", "<path d=\"M5 20L15 10\"/><path d=\"M13 4c4 0 7 3 7 7-4 0-7-3-7-7z\"/>"],
          ["player-options/subclass/college-of-hanabi.html", "Bard: College of Hanabi", "<path d=\"M12 4v4M12 16v4M4 12h4M16 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8\"/>"],
          ["player-options/subclass/college-of-masks.html", "Bard: College of Masks", "<path d=\"M4 6c5-2 11-2 16 0 0 7-3 12-8 12S4 13 4 6z\"/><path d=\"M8 10h2M14 10h2M9 14c1.5 1 4.5 1 6 0\"/>"],
          ["player-options/subclass/shrine-warden-domain.html", "Cleric: Shrine Warden Domain", "<path d=\"M3 6h18M5 9h14M7 6v14M17 6v14\"/>"],
          ["player-options/subclass/circle-of-the-yokai.html", "Druid: Circle of the Yokai", "<path d=\"M20 14a8 8 0 1 1-10-10 6 6 0 0 0 10 10z\"/>"],
          ["player-options/subclass/skeletal-blade.html", "Fighter: Skeletal Blade", "<path d=\"M12 3c-4 0-7 3-7 7 0 2 1 4 3 5v4h8v-4c2-1 3-3 3-5 0-4-3-7-7-7z\"/><path d=\"M9.5 11h.01M14.5 11h.01\"/>"],
          ["player-options/subclass/way-of-the-eight-gates.html", "Monk: Way of the Eight Gates", "<path d=\"M8 3h8l5 5v8l-5 5H8l-5-5V8z\"/>"],
          ["player-options/subclass/oath-of-the-yojimbo.html", "Paladin: Oath of the Yojimbo", "<path d=\"M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z\"/><path d=\"M12 8v8M9 11h6\"/>"],
          ["player-options/subclass/ronin.html", "Ranger: Rōnin", "<path d=\"M3 14l9-9 9 9z\"/><path d=\"M8 14v5h8v-5\"/>"],
          ["player-options/subclass/tamaya.html", "Rogue: Tamaya", "<path d=\"M12 3l7 9-7 9-7-9z\"/>"],
          ["player-options/subclass/spirit-caller.html", "Sorcerer: Spirit Caller", "<path d=\"M6 21V10a6 6 0 0 1 12 0v11l-3-2-3 2-3-2z\"/><path d=\"M10 10h.01M14 10h.01\"/>"],
          ["player-options/subclass/shinagami.html", "Warlock: The Shinigami", "<path d=\"M6 21L16 5\"/><path d=\"M16 5c4 0 6 3 5 7-2-3-5-4-8-3\"/>"],
          ["player-options/subclass/shinobi.html", "Wizard: Shinobi", "<path d=\"M12 12L4 4l4 8zM12 12l8-8-8 4zM12 12l8 8-4-8zM12 12l-8 8 8-4z\"/>"]
        ], true],
      ["player-options/backgrounds.html", "Backgrounds", "<path d=\"M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6z\"/><path d=\"M6 4a2 2 0 0 0 0 16\"/><path d=\"M10 9h6M10 13h6\"/>"],
      ["player-options/feats.html", "Feats", "<path d=\"M8 4h8v5a4 4 0 0 1-8 0z\"/><path d=\"M8 6H5v2a3 3 0 0 0 3 3M16 6h3v2a3 3 0 0 1-3 3\"/><path d=\"M12 13v4M9 20h6\"/>", "Feats pages",
        [
          ["player-options/feats/general-feats.html", "Feats", "<path d=\"M8 4h8v5a4 4 0 0 1-8 0z\"/><path d=\"M12 13v4M9 20h6\"/>"],
          ["player-options/feats/racial-feats.html", "Racial Feats", "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.5\"/><path d=\"M3 20c0-3.5 3-5 6-5s6 1.5 6 5M15 15c3 0 6 1 6 4\"/>"]
        ]],
      ["player-options/spells.html", "Spells", "<path d=\"M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5z\"/>", "Spells pages",
        [
          ["player-options/spells.html#list", "Spell list", "<path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.5\" cy=\"6\" r=\"1\"/><circle cx=\"4.5\" cy=\"12\" r=\"1\"/><circle cx=\"4.5\" cy=\"18\" r=\"1\"/>"]
        ]]
    ], true],
  ["magic-items.html", "Magic Items", "<path d=\"M6 4h12l3 5-9 12L3 9z\"/><path d=\"M3 9h18\"/>"],
  ["character-sheets.html", "Character Sheets", "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M9 8h6M9 12h6M9 16h4\"/>"]
  ];

  /* ---- renderer (no need to edit below) ---- */
  var aside = document.currentScript && document.currentScript.previousElementSibling;
  if (!aside || !aside.classList.contains("side")) aside = document.querySelector("aside.side");
  if (!aside) return;

  var page = aside.getAttribute("data-page") || HOME;
  var root = new Array(page.split("/").length).join("../");

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function link(it, current, ancestor) {
    return '<a href="' + root + it[0] + '" title="' + esc(it[1]) + '"' + (current ? " aria-current=page" : "") + (ancestor ? ' class="in"' : "") +
      '><svg viewBox="0 0 24 24" aria-hidden="true">' + it[2] + '</svg><span class="lbl">' + esc(it[1]) + "</span></a>";
  }
  // A menu path may end in #name (e.g. "player-options/spells.html#list"): a sub-page that lives
  // inside the same file. It is "current" while that #name is in the address bar.
  function file(it) { return it[0].split("#")[0]; }
  function hashOf(it) { var i = it[0].indexOf("#"); return i < 0 ? "" : it[0].slice(i + 1); }
  function curHash() { try { return decodeURIComponent((location.hash || "").slice(1)); } catch (e) { return ""; } }
  function isHere(it) {
    if (file(it) !== page || it[5]) return false;
    var h = hashOf(it);
    if (h) return curHash() === h;
    // a page that has in-file sub-pages is "here" only while none of them is open
    return !(it[4] && it[4].some(function (k) { return hashOf(k) && hashOf(k) === curHash(); }));
  }
  function contains(it) {
    return (file(it) === page && !it[5]) || (it[4] && it[4].some(contains));
  }
  // a sub-menu is only rendered while the current page is its parent or inside it
  function render(items) {
    return items.map(function (it) {
      var kids = it[4], here = isHere(it), inSection = contains(it);
      var out = link(it, here, inSection && !here);
      if (kids && inSection) {
        out += '<div class="subnav" role="group" aria-label="' + esc(it[3] || it[1]) + '">' + render(kids) + "</div>";
      }
      return out;
    }).join("");
  }
  var html = render(MENU);

  aside.innerHTML =
    '<div class="top"><button class="menu-btn" id="menu-btn" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Expand menu">' +
    '<svg class="bars" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
    '<svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<a class="brand" href="' + root + HOME + '"><b>' + esc(SITE_NAME) + "</b><span>" + esc(SITE_TAGLINE) + "</span></a></div>" +
    '<nav id="site-nav" aria-label="Rules pages">' + html + '</nav><div class="waves" aria-hidden="true"></div>';

  /* ---- sub-pages inside one file: refresh the highlighted item when the #name changes ---- */
  var navEl = aside.querySelector("#site-nav");
  window.addEventListener("hashchange", function () { if (navEl) navEl.innerHTML = render(MENU); });

  /* ---- keep the menu's scroll position between pages ---- */
  var KEY = "ryokko-nav-scroll";
  function saveScroll() { try { sessionStorage.setItem(KEY, String(aside.scrollTop)); } catch (e) {} }
  function restoreScroll() {
    var v = null;
    try { v = sessionStorage.getItem(KEY); } catch (e) {}
    if (v !== null && !isNaN(+v)) aside.scrollTop = +v;
    // make sure the current page's link is visible (first visit, or a saved spot that hides it)
    var cur = aside.querySelector("nav a[aria-current=page]:last-of-type") || aside.querySelector(".subnav a[aria-current=page]") || aside.querySelector("nav a[aria-current=page]");
    var kid = aside.querySelector(".subnav a[aria-current=page]");
    cur = kid || cur;
    if (cur) {
      var a = aside.getBoundingClientRect(), c = cur.getBoundingClientRect();
      if (c.top < a.top || c.bottom > a.bottom) aside.scrollTop += (c.top < a.top) ? c.top - a.top - 8 : c.bottom - a.bottom + 8;
    }
  }
  restoreScroll();
  window.addEventListener("load", restoreScroll);
  aside.addEventListener("scroll", saveScroll, { passive: true });
  aside.addEventListener("click", saveScroll);
  window.addEventListener("pagehide", saveScroll);
})();
