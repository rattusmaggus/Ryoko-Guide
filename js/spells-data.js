/* SPELL DATA
   To add a spell, paste a new block into the text below, in the same format as the others:
     Name
     Source+page (e.g. RGttYRp276 or WotKp209)
     "Level 3 Conjuration"  or  "Evocation Cantrip"  (add "(biomancy)" after the school if it has an alternative school)
     Casting Time: / Range: / Components: / Duration:
     description paragraphs (one per line; start a line with "- " to make it a bullet)
     Classes: Bard, Cleric, ...   (optional)
   Leave a blank line between spells. Order does not matter - the page sorts them. */
window.SPELL_TEXT = `
Acid Rain
RGttYRp276
Level 3 Conjuration
Casting Time: Action
Range: 90 feet
Components: V, S, M (a drop of acid)
Duration: Concentration, up to 1 minute
With a gentle patter, corrosive raindrops build to an acidic deluge in a 20-foot-radius, 60-foot-tall cylinder, centred on a point within range. When the rain begins, each creature in the area must make a Dexterity saving throw, taking 4d6 acid damage on failure, or half as much damage on a success. For the duration, a creature must also make this saving throw when it enters the spell's area for the first time on its turn or ends its turn there.
At Higher Levels. When you cast this spell using a spell slot of 4th level or higher, the acid damage increases by 1d6 for each slot level above 3rd.
Classes: Bender (Earth), Bender (Water), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Bakuryō's Blessèd Blizzard
WotKp209
Level 5 Conjuration
Casting Time: Bonus action
Range: Self (20-foot radius)
Components: V, S, M (a snowflake made of mithral, worth at least 500 gp)
Duration: Concentration, up to 1 minute
You invoke the tenets of the heavenly dragon, Bakuryō, rewarding those who struggle and punishing the dishonourable.
A freezing storm radiates from you in an aura with a 20-foot radius, covering allies in icy armour and freezing foes. The aura lasts for the duration, and it moves with you, centred on you.
When you cast this spell, and when a creature you can see enters the area for the first time on its turn, you must decide whether you wish to bless the creature. If you do so, the creature gains a +2 bonus to its AC while in the aura. Once you bless a creature, it remains blessed until the spell ends.
If you choose not to bless the creature, it must make a Constitution saving throw. On a failure, it takes 3d10 cold damage, and its speed is reduced to 0 feet while in the aura. A creature can repeat this save at the end of each of its turns. On a successful save, its speed is halved while in the aura.
Using a Higher-Level Spell Slot. When you cast this spell using a spell slot of 6th level or higher, the damage increases by 1d10 for each slot level above 5th.
Classes: Bender (Water), Cleric, Cleric, Druid, Druid, Paladin, Paladin, Warlock, Warlock, Wizard, Wizard

Blinding Radiance
RGttYRp277
Level 4 Evocation
Casting Time: Action
Range: Self (10-foot radius)
Components: V, S, M (a strip of magnesium)
Duration: Concentration, up to 1 minute
Bright light erupts from your form and dazzles those around you. For the duration, you emit bright light in a 50-foot radius and dim light for an additional 50 feet. Each creature that moves within 10 feet of you for the first time on its turn or that starts its turn there must make a Constitution saving throw. On a failure, a creature takes 3d10 radiant damage and is blinded until the start of its next turn. On a success, a creature takes half as much damage and isn't blinded.
At Higher Levels. When you cast this spell using a spell slot of 5th level or higher, the damage increases by 1d10 for each slot level above 4th.
Classes: Cleric, Cleric, Paladin, Paladin, Sorcerer, Sorcerer, Warlock, Warlock

Bloodweave
WotKp210
Level 2 Enchantment
Casting Time: Action
Range: 60 feet
Components: V, S
Duration: 1 round
You attempt to seize control of the blood inside a Humanoid you can see with range. The target must make a Constitution saving throw. On a failed save, you can force that creature to use its reaction to move up to its speed in a direction you choose, and then use its action on its next turn to do one of the following: fall prone, drop what it is holding, or make one weapon attack against a creature you choose within its reach or range. At the end of that creature's compelled action, your command over its body fades.
Creatures that have a challenge rating or level of 5 or higher automatically succeed on the Constitution saving throw to resist this effect.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the challenge rating or level of creatures that automatically succeed on this saving throw increases by 3 for each slot level above 2nd. When you cast this spell using a spell slot of 5th level or higher, it can target any creature with blood, not only Humanoids.
Classes: Bard, Bard, Bender (Water), Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Cage of Frozen Tears
RGttYRp277
Level 4 Conjuration
Casting Time: 1 minute
Range: Touch
Components: V, S, M (a snowflake)
Duration: 24 hours
You imbue a 20-foot-radius circle of ground you touch with an icy trap. The trap is nearly invisible, requiring an Intelligence (Investigation) check against your spell save DC to find it. When you cast the spell, choose a Trigger:
- When a creature of a type you specify enters the area or reaches its centre.
- When any creature other than ones you designate to not trigger it enters the area or reaches its centre.
- When you use your reaction to trigger it.
When the trap is triggered, frosty spikes erupt from the ground, stabbing and trapping creatures within the area in a painful embrace. Each creature in the area when the trap is triggered must make a Dexterity saving throw. On a failure, a creature takes 2d8 piercing damage and 2d8 cold damage and is restrained for 1 minute. On a success, a creature takes half as much damage and is not restrained. A creature can use its action to make a Strength check against your spell save DC, freeing itself or a trapped creature within its reach on a success.
A creature that starts its turn restrained by the ice sees horrifying visions of its past reflected back at it and must succeed on a Wisdom saving throw or become frightened of the reflections that surround it until the start of its next turn. While frightened in this way, the creature can't attempt the Strength check to free itself or another creature. A creature that ends its turn restrained by the ice takes 2d8 cold damage.
At Higher Levels. When you cast this spell using a spell slot of 5th level or higher, each cold damage increases by 1d8 for each slot level above 4th.

Calm Air
RGttYRp278
Level 2 Transmutation
Casting Time: Bonus action
Range: 120 feet
Components: V, S
Duration: Concentration, up to 1 minute
With a calming gesture and soothing word, you calm the air in a 60-foot cube centred on a point within range for the duration. In the area, wind becomes still, the flow of poisonous gases is halted, and the effects of air-based spells of a level equal to or lower than this spell, such as the wind drake spell, are prevented and suppressed.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the level of air-based spells suppressed by this spell increases.

Calm Earth
RGttYRp278
Level 2 Transmutation
Casting Time: Bonus action
Range: 120 feet
Components: V, S
Duration: Concentration, up to 1 minute
With a disciplined gesture and stalwart word, you calm the earth in a 60-foot cube centred on a point within range for the duration. In the area, a rockslide grinds to a halt, ground tremors are soothed, and the effects of earth-based spells of a level equal to or lower than this spell, such as the earthen uppercut spell, are prevented and suppressed.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the level of earth-based spells suppressed by this spell increases.

Calm Flames
RGttYRp278
Level 2 Transmutation
Casting Time: Bonus action
Range: 120 feet
Components: V, S
Duration: Concentration, up to 1 minute
With a quelling gesture and subduing word, you calm any fire in a 60-foot cube centred on a point within range for the duration. In the area, a wildfire is reduced to glowing embers, a forge's flames are extinguished, and the effects of fire-based spells of a level equal to or lower than this spell, such as the flaming sphere spell, are prevented and suppressed.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the level of fire-based spells suppressed by this spell increases.

Calm Waters
WotKp210
Level 2 Transmutation
Casting Time: Bonus action
Range: 120 feet
Components: V, S
Duration: Concentration, up to 1 minute
With a peaceful gesture and murmuring word, you calm the water in a 60-foot cube centred on a point within range for the duration. In the area, a tumultuous stream becomes swimmable, a stormy ocean gains a moment of reprieve, and the effects of water-based spells of a level equal to or lower than this spell, such as the riptide spell, are prevented and suppressed.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the level of water-based spells suppressed by this spell increases.

Cloud Stride
WotKp210
Level 4 Transmutation
Casting Time: 1 minute or Ritual
Range: 30 feet
Components: V, S, M (a mithral feather worth at least 100 gp, which the spell consumes)
Duration: 24 hours
This spell grants up to ten willing creatures you can see within range the ability to walk on heavily obscuring water vapour (such as cloud, fog, and mist) as if it were solid ground until the spell ends. An affected creature can suspend this effect on itself as a bonus action, allowing it to pass through water vapour until it restarts the effect, which it can do as a bonus action.
A creature affected by this spell falls at a rate of 60 feet per round, takes no falling damage when it lands, and can land on its feet. In addition, its jump distance is quadrupled when it jumps off of water vapour, but it leaves an obvious contrail in its wake.
Classes: Bender (Air), Bender (Water), Druid, Druid, Ranger, Ranger, Sorcerer, Sorcerer, Tamer, Wizard, Wizard

Concussion
RGttYRp280
Evocation Cantrip
Casting Time: Action
Range: 60 feet
Components: V, S
Duration: Instantaneous
With a thdoom that can be heard 100 feet away, you cause a sudden increase in the air pressure surrounding a creature you can see within range. The target must succeed on a Constitution saving throw or take 1d8 thunder damage and become deafened until the start of your next turn.
This spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).
Classes: Bender (Air), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Cyclone
RGttYRp280
Level 5 Evocation
Casting Time: Action
Range: Self
Components: V, S, M (a smoke-filled crystal)
Duration: Concentration, up to 1 minute
A cyclone of swirling wind encases you. For the duration, you have a flying speed of 30 feet and can hover, and weapon attack rolls against you have disadvantage.
As a bonus action on your turns until the spell ends, you can cause the cyclone to emit a blast of wind. Make a melee or ranged spell attack against a creature within 30 feet of you. On a hit, the creature takes 3d8 bludgeoning damage and is pushed 15 feet directly away from you.
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, the damage of the blast of wind increases by 1d8 for each slot level above 5th.
Classes: Bender (Air), Druid, Druid, Warlock, Warlock, Wizard, Wizard

Dash Strike
RGttYRp280
Transmutation Cantrip
Casting Time: Action
Range: Self
Components: S
Duration: Instantaneous
With a deft flourish, you propel yourself up to 10 feet and then can immediately make an unarmed strike or a melee attack with a weapon you are holding against a creature within your reach. Immediately after you hit or miss with this attack, you can move up to 10 feet without provoking opportunity attacks.
The distance up to which you can travel with this spell increases by 5 feet when you reach 5th level (15 feet), 11th level (20 feet), and 17th level (25 feet).
Classes: Bard, Bard, Bender (Air), Druid, Druid, Wizard, Wizard

Depth Charge
RGttYRp281
Level 3 Evocation
Casting Time: Action
Range: 90 feet
Components: V, S, M (some metamorphic rock)
Duration: Instantaneous
With a boom that can be heard 300 feet away (or 1,000 feet in a liquid), a pulse of thunder ripples out from a point you choose within range. Each creature in a 20-foot-radius sphere centred on that point must make a Constitution saving throw. A target takes 7d6 thunder damage on a failed save, or half as much damage on a successful one. This damage increases to 9d6 if the affected creature is submerged in a liquid.
At Higher Levels. When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6 for each slot level above 3rd.
Classes: Bender (Air), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Earthen Fist
RGttYRp281
Conjuration Cantrip
Casting Time: Action
Range: 10 feet
Components: S
Duration: Instantaneous
You conjure a fist or foot made of rock and earth, punching it towards a creature within 10 feet of you. Make a melee spell attack. On a hit, the target takes 1d8 bludgeoning damage and must succeed on a Strength saving throw or you either knock it prone or push it 5 feet directly away from you (your choice).
This spell's damage and distance a target is pushed increases by 1d8 and 5 feet when you reach 5th level (2d8 and 10 feet), 11th level (3d8 and 15 feet), and 17th level (4d8 and 20 feet).
Classes: Bender (Earth), Druid, Druid

Earthen Uppercut
WotKp210
Level 1 Transmutation
Casting Time: Action
Range: Self (30-foot line)
Components: S, M (a mosaic tile)
Duration: Instantaneous
Stone erupts upward from the ground in a line extending from you that is 30 feet long, 10 feet wide, and 10 feet high. Each creature in the area must make a Dexterity saving throw. On a failure, a creature takes 1d10 bludgeoning damage and is flung 10 feet in a direction of your choice where it lands prone. On a success, a creature takes half as much damage and isn't flung.
At Higher Levels. When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d10, and the distance you can fling a target increases by 5 feet, for each slot level above 1st.
Classes: Bender (Earth), Druid, Druid, Wizard, Wizard

Earthskin
RGttYRp282
Level 2 Transmutation (biomancy)
Casting Time: Action
Range: Touch
Components: V, S, M (a carved stone figurine)
Duration: 10 minutes
At your touch, the skin of a willing creature hardens with stone-like fortification. Its speed is reduced by 5 feet and, when you cast this spell and at the start of each of the target's turns, it gains 2d4 temporary hit points. When the spell ends, the target loses any remaining temporary hit points granted by this spell.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.
Classes: Bender (Earth), Druid, Druid, Ranger, Ranger, Sorcerer, Sorcerer, Tamer, Wizard, Wizard

Endoleech
RGttYRp282
Level 2 Evocation (biomancy)
Casting Time: Action
Range: Touch
Components: V, S, M (a toenail lost to frostbite)
Duration: Instantaneous
You touch a creature, absorbing the energy from its body and bolstering your metabolism. Make a melee spell attack against a creature you can reach. On a hit, the target takes 5d6 cold damage and can't take reactions until the end of its next turn. In addition, until the end of its next turn, its speed is reduced by 15 feet, and your speed is increased by 15 feet.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d6 for each slot level above 2nd.
Classes: Bender (Water), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Endure
RGttYRp282
Level 5 Necromancy
Casting Time: Action
Range: 60 feet
Components: V, S, M (a gem-encrusted cockroach worth 250 gp, which the spell consumes)
Duration: 1 minute
Choose a willing creature you can see within range; it ceases to heed the pained calls of its body, needing neither food nor water to exist. An affected creature ignores the effects of exhaustion and the poisoned condition, and it can't be incapacitated, stunned, paralysed, or knocked unconscious.
Each time an affected creature takes damage that would reduce its hit points to 0, it makes a death saving throw instead. If the creature fails 3 death saving throws, it dies.
When the spell ends, the creature gains a level of exhaustion for each death saving throw it failed. If the creature is resurrected after dying from these failed death saving throws, it does not regain consciousness for a duration equal to the time for which this spell affected it. When it wakes, it gains 3 levels of exhaustion.
If the creature is still alive when the spell ends, it falls unconscious for a duration equal to the time for which this spell affected it. Whilst unconscious in this way, the creature can not be awakened by any means short of a wish spell.
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, you can increase the duration to 10 minutes (6th level), 1 hour (7th level), 8 hours (8th level), or 1 day (9th level).
Classes: Cleric, Cleric, Druid, Druid, Paladin, Paladin, Ranger, Ranger, Tamer, Warlock, Warlock

Eruption
RGttYRp283
Level 5 Transmutation
Casting Time: Action
Range: 90 feet
Components: S, M (a broken stone tile)
Duration: Instantaneous
You stamp your foot, causing the ground to fling upwards and form jagged spikes of rock in a 20-foot-radius circle centred on a point on a stone or earthen surface you can see within range. That area becomes difficult terrain, and each creature in the area must make a Strength saving throw.
On a failure, a creature takes 4d8 piercing damage and is thrown 2d6 * 10 feet directly away from the surface (which can include vertically). On a success, a creature takes half as much damage and isn't thrown. Creatures that are Huge or larger have advantage on this saving throw. Each 5-foot-diameter portion of the difficult terrain requires at least 1 minute to clear by hand.
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, the damage increases by 1d8 for each slot level above 5th. In addition, the distance a creature is thrown increases to 2d8 * 10 feet (6th level), 2d10 * 10 feet (7th level), 2d12 * 10 feet (8th level), or 2d20 * 10 feet (9th level).
Classes: Bender (Earth), Druid, Druid, Sorcerer, Sorcerer

Extract Shirikodama
RGttYRp283
Level 3 Necromancy
Casting Time: Action
Range: Touch
Components: V, S, M (a slice of cucumber)
Duration: Instantaneous
You phase your hand into a creature's body and attempt to tear away a fragment of its soul. The creature must make a Charisma saving throw. On a failure, it takes 4d10 necrotic damage, you gain temporary hit points equal to half the damage dealt, and you gain advantage on the next attack roll, ability check, or saving throw you make before the end of your next turn. On a success, the creature takes half as much damage, and you don't gain any benefits. Creatures without souls automatically succeed on this saving throw.
At Higher Levels. When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d10 for each slot level above 3rd.
Classes: Bender (Water), Cleric, Cleric, Warlock, Warlock

Feverskin
RGttYRp284
Level 5 Evocation (biomancy)
Casting Time: Action
Range: Self
Components: V, S, M (a red hot chilli pepper, which the spell consumes)
Duration: Concentration, up to 1 minute
You eat a chilli pepper, your metabolism increases, and your skin begins to burn to the touch. Make a melee spell attack against a creature within your reach. On a hit, the target takes 6d6 fire damage. Until the spell ends, you can use an action on each of your subsequent turns to make this attack again.
For the duration, your walking speed increases by 15 feet, and you gain 2d6 temporary hit points at the start of each of your turns.
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, the damage increases by 1d6 for each slot level above 5th.
Classes: Bender (Fire), Cleric, Cleric, Druid, Druid, Sorcerer, Sorcerer, Tamer, Warlock, Warlock, Wizard, Wizard

Flaming Tiger Leap
RGttYRp284
Level 3 Transmutation
Casting Time: Action
Range: Self (15-foot radius)
Components: V, S
Duration: Instantaneous
You erupt from the ground like a firework of the College of Hanabi, but thankfully without exploding at your apex. Each creature within a 15-foot-radius, 5-foot-high cylinder centred on you must make a Dexterity saving throw.
A creature takes 5d6 fire damage on a failed save, or half as much damage on a successful one. Until the end of your turn, you gain a flying speed of 120 feet, and your movement doesn't provoke opportunity attacks.
At Higher Levels. When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6, and your flying speed increases by 30 feet, for each slot level above 3rd.
Classes: Bender (Fire), Druid, Druid, Ranger, Ranger, Sorcerer, Sorcerer, Wizard, Wizard

Flash
WotKp211
Level 1 Evocation
Casting Time: Reaction, which you take when a creature within 10 feet of you that you can see targets you with an attack
Range: 10 feet
Components: S, M (a bead of magnesium)
Duration: Instantaneous
You exploit a creature's focus on you to detonate a blinding flash of light. The attacking creature must succeed on a Constitution saving throw or be blinded until the end of its next turn.
Classes: Bard, Bard, Bender (Fire), Cleric, Cleric, Druid, Druid, Paladin, Paladin, Sorcerer, Sorcerer, Tamer, Wizard, Wizard

Flashbang
RGttYRp284
Level 3 Evocation
Casting Time: Action
Range: 60 feet
Components: V, S, M (a handful of metal powder)
Duration: Instantaneous
You throw a tiny spark at a point within range where it erupts with a bright flash and thunderous bang which can be heard 600 feet away. Each creature in a 10-foot-radius sphere centred on that point must make a Constitution saving throw. On a failure, a creature takes 2d8 thunder damage and is blinded and deafened for 1 minute. On a success, a creature takes half as much damage and isn't blinded or deafened. A creature can repeat this saving throw at the end of each of its turns, ending the effect on itself on a success.
At Higher Levels. When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d8, and the radius increases by 5 feet, for each slot level above 3rd.
Classes: Bard, Bard, Bender (Air), Ranger, Ranger, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Gravity Repulsion
WotKp211
Level 4 Evocation
Casting Time: Action
Range: Self (20-foot radius)
Components: V, S
Duration: Concentration, up to 1 minute
You emit waves of gravitational energy, distorting the trajectories of incoming projectiles and making movement difficult. For the duration, ranged weapon attacks made against you have disadvantage. In addition, the area within 20 feet of you is difficult terrain for creatures of your choice that you can see.
Gravity Pulse. When you cast this spell and as a bonus action on your subsequent turns, you can create a gravity pulse, forcing one Huge or smaller creature of your choice that you can see within 20 feet of you to make a Strength saving throw. On a failure, the creature is pushed 10 feet in a direction of your choice, which can be upward, and falls prone, taking 3d6 force damage.
At Higher Levels. When you cast this spell using a spell slot of 5th level or higher, the radius of the difficult terrain increases by 5 feet, and gravity pulse's damage and range increase by 1d6 and 5 feet, respectively, for each slot level above 4th.
Classes: Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Gravity Smash
WotKp211
Level 5 Evocation
Casting Time: Action
Range: 120 feet
Components: V, S
Duration: Concentration, up to 1 round
You strike the ground, choosing a point you can see within range to begin accumulating gravity. A 40-foot-radius, 100-foot-high cylinder centred on that point becomes difficult terrain until the start of your next turn. When the spell ends, the gravity reaches a critical magnitude, smashing all creatures in the cylinder downwards; each creature in the area must make a Strength saving throw. If the spell lasts its full duration and ends at the start of your next turn, then, on a failed saving throw, a creature takes 8d10 force damage and is knocked prone. If the spell ends before the start of your next turn, a creature takes 4d10 force damage on a failure instead. On a successful save, a creature takes half as much damage and isn't knocked prone.
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, both damage values increase by 1d10 for each slot level above 5th.
Classes: Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Ice Moon
WotKp211
Level 1 Conjuration
Casting Time: Action
Range: Self (30-foot line)
Components: V, S, M (a snowflake)
Duration: Instantaneous
You form a curving blade of ice and project it forward in an eviscerating rush. Each creature in a 5-foot-wide, 30-foot-long line must make a Dexterity saving throw. On a failure, a creature takes 1d6 slashing damage and 1d6 cold damage, and its speed is reduced by 10 feet until the end of its next turn. On a success, a creature takes half as much damage and its speed is unaffected.
At Higher Levels. When you cast this spell using a spell slot of 2nd level or higher, the cold damage increases by 1d6 for each slot level above 1st.
Classes: Bender (Water), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Iminada's Umigiri
WotKp212
Level 5 Illusion
Casting Time: Action
Range: 120 feet
Components: S, M (a piece of whalebone)
Duration: Concentration, up to 1 minute
You create a 60-foot cube of swirling, green fog centred on a point within range that lasts for the duration. The fog heavily obscures the area, spreads around corners, is unaffected by wind, and thrums with illusions.
A creature that starts its turn in the area or enters the area for the first time on a turn must make an Intelligence saving throw. On a failure, the creature takes 5d8 psychic damage and becomes frightened of the illusions, which surround it. On a success, a creature takes half as much damage and isn't frightened by the illusions. A creature that makes an attack against these illusions (AC equals your spell save DC) and hits can repeat the saving throw, ending the frightened condition on itself on a success and automatically succeeding on saves against the spell for the duration.
The frightening effect ends for an affected creature if it leaves the area.
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, the damage increases by 1d8, and the area of the fog increases by 20 feet, for each slot level above 5th.
Classes: Bard, Bard, Bender (Air), Bender (Water), Cleric, Cleric, Warlock, Warlock, Wizard, Wizard

Incendiary Strike
RGttYRp285
Evocation Cantrip
Casting Time: Action
Range: Self
Components: V, S
Duration: Instantaneous
Flame envelopes your strike, surging through you and into a target. Make an unarmed strike or a melee attack with a weapon you're holding against one creature within 5 feet of you. On a hit, the target suffers the attack's normal effects, and it takes an extra 1d6 fire damage.
When you reach 5th level, the attack deals an extra 1d6 fire damage (2d6) to the target on a hit, and the reach of the attack increases by 5 feet (10 feet). The fire damage and range increase by 1d6 and 5 feet again at 11th level (3d6 and 15 feet) and 17th level (4d6 and 20 feet).
Classes: Bender (Fire), Druid, Druid

Inner Flame
RGttYRp286
Level 1 Abjuration
Casting Time: Bonus action
Range: Self
Components: V
Duration: Instantaneous
Your body becomes wreathed in flame. Creatures you are touching must succeed on a Constitution saving throw, taking 2d6 fire damage on a failed save, or half as much damage on a successful one. A creature you are grappling, or are grappled by, automatically fails this saving throw. If you are grappled by a creature that fails this saving throw, the creature releases you and the grapple ends.
At Higher Levels. When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st.
Classes: Bender (Fire), Cleric, Cleric, Druid, Druid, Paladin, Paladin, Ranger, Ranger, Tamer, Warlock, Warlock

Lifesap Aura
RGttYRp286
Level 2 Necromancy
Casting Time: Action
Range: Self
Components: V, S
Duration: 1 minute
You create a barrier of tempestuous necrotic energy that spirals around you for the duration. Your current hit points and hit point maximum are reduced by an amount equal to the spell's level at the start of each of your turns. When this spell ends, your hit point maximum returns to normal.
If a creature hits you with a melee attack roll, that creature takes 2d8 necrotic damage. In addition, you are immune to being frightened, and you have advantage on Intimidation (Charisma) checks. You can dismiss this spell as an action.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d8 for each slot level above 2nd.
Classes: Cleric, Cleric, Druid, Druid, Paladin, Paladin

Lion's Roar
RGttYRp286
Level 4 Conjuration
Casting Time: Action
Range: Self
Components: V, S, M (some burnt hair)
Duration: Concentration, up to 1 minute
You conjure a roaring lion's head made of writhing flame that moves with you, wielding it like an extension of your body for the duration. When you conjure the lion and as a bonus action on your subsequent turns, you can cause one of the following effects with it.
Fiery Maw. The lion bites a creature or object within 30 feet of you. Make a melee spell attack against the target. On a hit, it takes 4d6 fire damage.
Flaming Mane. The lion's head encases your own until the start of your next turn. When a creature within 10 feet of you hits you with a melee attack, the lion bites the attacker, dealing 3d6 fire damage to it.
Roar of the Pride. The flames roar. Each creature of your choice within 20 feet of you must succeed on a Wisdom saving throw or be frightened of you until the spell ends. A frightened creature can repeat this saving throw at the end of each of its turns, ending the effect on itself on a success. A creature that succeeds on this saving throw is immune to this effect until the spell ends.
At Higher Levels. When you cast this spell using a spell slot of 5th level or higher, the damage from the Fiery Maw and Flaming Mane options each increase by 1d6 for each slot level above 4th.
Classes: Bender (Fire), Druid, Druid, Ranger, Ranger, Sorcerer, Sorcerer, Wizard, Wizard

Magatsuchi's Lantern
WotKp212
Level 5 Illusion
Casting Time: Action
Range: Self (10-foot radius)
Components: S, M (a piece of spirit lantern amber)
Duration: Concentration, up to 10 minutes
A warm, ethereal light in the shape of a kodama's spirit lantern surrounds you for the duration, creating dim light in enrapturing patterns in an aura with a 10-foot radius. Until the spell ends, the aura moves with you, centred on you. When you create the aura, you can designate any number of creatures to be unaffected by it.
A creature that starts its turn in the area, or that enters the aura's area for the first time on a turn, must succeed on a Wisdom saving throw or be charmed by you. The charmed creature is incapacitated and moves only if you verbally or gesturally command it to use its reaction to move. You can command it to use its reaction to move with you as you move, in which case it makes every effort to stay within the aura. A creature that leaves the aura ceases to be charmed at the start of its next turn. The effect ends early for an affected creature if it takes any damage or if someone else uses an action to shake the creature out of its stupor.
A creature that ceases to be charmed by this spell knows that it was charmed by you and has advantage on saving throws against this spell for the next 24 hours.
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, the radius of the aura increases by 5 feet for each slot level above 5th.
Classes: Bard, Bard, Bender (Fire), Druid, Druid, Paladin, Paladin, Ranger, Ranger, Warlock, Warlock

Mireball
WotKp212
Level 3 Conjuration
Casting Time: Action
Range: 150 feet
Components: V, S, M (a tiny ball of guano and mud)
Duration: 1 minute
A blob of gloopy mud splunks from your pointed finger to a point you choose within range, where it splooges with a wet burp into an explosion of sludge. Each creature in a 15-foot-radius sphere centred on that point must make a Strength saving throw. On a failed save, a target takes 3d10 bludgeoning damage and is knocked prone. On a successful one, it takes half as much damage and is not knocked prone.
In addition, all surfaces within the area become covered in unpredictably slick and sticky patches of mud for the duration. The first time a creature moves through the muddy area on its turn, it must succeed on a Dexterity saving throw against your spell save DC or fall prone. A creature moving through the area at half speed doesn't need to make the saving throw.
At Higher Levels. When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d10 for each slot level above 3rd.
Classes: Bard, Bard, Bender (Earth), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock

Mirror of Reflection
RGttYRp288
Level 2 Conjuration
Casting Time: Bonus action
Range: 60 feet
Components: V, S, M (a shard of reflective glass)
Duration: 10 minutes
You create a floating sheet of curved, reflective ice within range that lasts for the duration or until you cast this spell again. When a creature you can see makes a ranged attack with a piece of ammunition or other physical missile that passes through a space within 10 feet of the mirror, you can use your reaction to move the mirror to intercept the missile. Make a ranged spell attack. If the result of your attack roll is higher than the missile's attack roll, the missile is redirected back at the attacking creature, using your ranged attack roll to determine whether it hits or misses.
As a bonus action on your turn, you can move the mirror up to 20 feet.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the distance at which the mirror can intercept a missile increases by 5 feet, and the distance you can move the mirror as a bonus action on your turn increases by 10 feet, for each slot level above 2nd.
Classes: Bard, Bard, Bender (Water), Cleric, Cleric, Druid, Druid, Ranger, Ranger, Tamer

Nomi's Adamantine Carapace
WotKp212
Level 5 Transmutation
Casting Time: Action
Range: Touch
Components: V, S, M (a hunk of adamantine worth at least 300 gp)
Duration: Concentration, up to 1 hour
You touch a willing creature, causing blue-green veins of adamantine to thread through its skin, making it tougher than steel and as flexible as silk. For the duration, the target has resistance to acid, bludgeoning, piercing, and slashing damage, and its base AC is 20 (a shield's benefits apply as normal).
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, the base AC increases by 1 for each slot level above 5th.
Classes: Bard, Bard, Bender (Earth), Cleric, Cleric, Druid, Druid, Paladin, Paladin, Ranger, Ranger, Tamer

Pins & Needles
RGttYRp289
Evocation Cantrip (biomancy)
Casting Time: Action
Range: 60 feet
Components: V, S
Duration: Instantaneous
You momentarily shut down a small part of the nervous system of a creature you can see within range, before overstimulating it and causing crippling pain. The creature must succeed on a Constitution saving throw or take 1d8 psychic damage. If the target fails its saving throw by 5 or more, it has disadvantage on the next attack roll it makes before the end of its next turn as it temporarily loses full control of a part of its body.
This spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).
Classes: Bender (Water), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Protection
RGttYRp289
Level 2 Abjuration
Casting Time: Action
Range: 30 feet
Components: V, S, M (a miniature silver shield worth 10 gp, which the spell consumes)
Duration: Concentration, up to 1 hour
You trace a warding sigil in the air, sending it to slowly circle a willing creature you can see for the next hour. Immediately before the target next takes damage, except psychic damage, the ward triggers. Until the end of the target's next turn, it has resistance to all damage excluding psychic, including the triggering damage. The warding sigil then disappears, and the spell ends on the target.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.
Classes: Bard, Bard, Bender (Earth), Cleric, Cleric, Druid, Druid, Paladin, Paladin, Ranger, Ranger, Tamer

Raiko's Rending Rage
WotKp213
Level 5 Transmutation
Casting Time: Action
Range: Self
Components: V, S, M (a piece of fulgurite)
Duration: Instantaneous
You imbue yourself with the swift rage of a tempest, turning your movement into a storm of thunder and lightning. Until the end of the turn, you gain 40 feet of additional movement, your movement doesn't provoke opportunity attacks, and you can make up to four melee weapon attacks (no action required), though each must be against a different target. On a hit, these attacks deal an extra 2d8 lightning damage.
At the end of the turn, a thunderous boom follows in your wake that can be heard 2,500 feet away. Each creature you attacked with this spell must make a Constitution saving throw. On a failure, a creature takes 2d8 thunder damage and is knocked prone. On a success, a creature takes half as much damage and is not knocked prone.
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, the lightning and thunder damage each increase by 1d8 for each slot level above 5th.
Classes: Bender (Air), Bender (Fire), Ranger, Ranger, Wizard, Wizard

Redirect Lightning
RGttYRp290
Level 2 Abjuration
Casting Time: Reaction, which you take when you take lightning damage
Range: Self
Components: S
Duration: Instantaneous
You attempt to capture and redirect lightning. Make an Arcana check using your spellcasting ability, with a DC equal to half the lightning damage taken. On a failure, you gain resistance to lightning damage until the end of the turn, including against the triggering damage. On a success, you gain immunity to lightning damage until the end of the turn, including against the triggering damage. In addition, if the source of the damage was a spell, the spell's area stops at you if it is a line, and you can reflect the spell back at the source as though it originated from you, using your spell save DC or spell attack modifier, turning the caster into the target.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the casting time of the spell changes to "1 reaction, which you take when a creature within a certain range of you takes lightning damage". This range is 10 feet at 3rd level, and increases by 10 feet for each slot level above 3rd. When you redirect lightning away from a target other than yourself, that creature gains resistance or immunity to lightning damage (on a failure or success, respectively) instead of you.
Classes: Bender (Air), Bender (Fire), Druid, Druid, Ranger, Ranger, Sorcerer, Sorcerer, Wizard, Wizard

Reinforce
RGttYRp290
Transmutation Cantrip
Casting Time: Action
Range: Touch
Components: V, S, M (a spherical pebble)
Duration: Instantaneous
You place your hand on one Large or smaller creature, imbuing it with the resilience and fortitude of stone. That target gains 4 temporary hit points. These temporary hit points disappear if you cast the spell again.
The temporary hit points granted by this spell increase by 3 when you reach 5th level (7), 11th level (10), and 17th level (13).
Classes: Bender (Earth), Cleric, Cleric, Druid, Druid, Tamer

Repulsing Palm
RGttYRp291
Level 1 Evocation
Casting Time: Action
Range: Self
Components: S
Duration: Instantaneous
You empower yourself with the unimpedable motion of a tectonic plate. Make an unarmed strike or melee attack with a weapon you're holding against one creature within your reach. On a hit, the target suffers the attack's normal effects, and if the target is Large or smaller, you can choose to push it up to 30 feet directly away from you.
If the target collides with an object or creature, it stops moving, falls prone, and takes 2d8 bludgeoning damage. If it collides with an object, the object takes 2d8 bludgeoning damage. If it collides with a creature, that creature must make a Dexterity saving throw, taking 2d8 bludgeoning damage and being knocked prone on a failed save, or taking half as much damage and not falling prone on a successful one.
At Higher Levels. When you cast this spell using a spell slot of 2nd level or higher, the damage upon collision increases by 1d8 for each slot level above 1st.
Classes: Bard, Bard, Bender (Air), Cleric, Cleric, Paladin, Paladin, Ranger, Ranger, Wizard, Wizard

Riptide
WotKp213
Level 2 Transmutation
Casting Time: Action
Range: 300 feet
Components: V, S
Duration: Concentration, up to 1 minute
Choose one creature you can see within range that is in at least 2 feet of water and choose a direction. Turbulent currents wrap around the creature. For the duration, the target must make a Strength saving throw at the start of each of its turns. On a failure, it is dragged 30 feet in the direction you chose, and its swimming speed is reduced to 0 feet until the start of its next turn. On a success, the creature can move normally until the start of its next turn.
As a bonus action on your turn, you can change the direction of the underwater currents. The spell ends early if the creature is ever out of the spell's range or is no longer in water at least 2 feet deep.
Classes: Bender (Water), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Rock Tomb
RGttYRp291
Level 4 Conjuration
Casting Time: Action
Range: 60 feet
Components: V, S, M (a pebble)
Duration: Concentration, up to 1 minute
You conjure a tomb of earth, attempting to encase a Large or smaller creature you can see within range inside of it, which occupies the same space as the creature until the spell ends. If the target is unwilling, it can make a Dexterity saving throw. On a success, it avoids being encased and is pushed to an unoccupied space within 5 feet of the tomb.
The tomb provides total cover for targets on the other side of it, and any creature encased within is blinded and restrained. The tomb is an object with AC 16, 50 hit points, immunity to poison and psychic damage, and vulnerability to thunder damage. Reducing the tomb to 0 hit points destroys it and ends the spell.
At Higher Levels. When you cast this spell using a spell slot of 5th level or higher, the AC of the tomb increases by 1, and its hit points increase by 10, for each slot level above 4th. In addition, when you use a spell slot of 6th level or higher, it can target a Huge creature, and when you use a spell slot of 8th or 9th level, it can target a Gargantuan creature.
Classes: Bard, Bard, Bender (Earth), Druid, Druid

Ryoko's Revelation
RGttYRp292
Level 3 Divination
Casting Time: 1 minute
Range: Touch
Components: V, S, M (an object)
Duration: Concentration, up to 24 hours
You touch an object and enter a trance, choosing a point within the past week in which to begin your observation. You observe everything to have occurred within 60 feet of the object as if you were there, for as long as you stay in the trance. Ability checks you make while in your trance, such as Perception or Investigation checks to observe or discern information, use your spellcasting ability instead of any other ability. During your trance, you are deaf and blind with regard to your own senses. Objects and creatures hidden from divination magic appear as silent voids in this recollection.
At Higher Levels. When you cast this spell using a spell slot of 4th level or higher, you can observe further back in time, and time travels faster within your trance. At 4th level, you can look as far back as 1 month, and each minute you spend in your trance allows you to observe 2 minutes (allowing you to observe 48 hours during your 24 hour trance). At 5th level, this is 1 year and 3 minutes; 6th level, 10 years and 4 minutes; 7th level, 100 years and 5 minutes; 8th level, 1,000 years and 6 minutes; 9th level, 10,000 years and 7 minutes.
Classes: Bard, Bard, Bender (Water), Cleric, Cleric, Wizard, Wizard

See Future Death
RGttYRp292
Level 1 Divination
Casting Time: Action
Range: Self
Components: S, M (a piece of broken mirror)
Duration: 1 minute
You peer into the divergent potentials of the future, your attention drawn to moments of your own harm. For the duration, any critical hits you suffer become normal hits, and opportunity attacks against you have disadvantage. In addition, when an attacker hits you with an attack or you fail a Strength or Dexterity saving throw, you can use your reaction to roll 2d4 and add the result to your AC against that attack or to the result of the saving throw, potentially turning a hit into a miss or a failure into a success. Once you have used this reaction, the spell ends early.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the duration of the spell increases to 10 minutes (3rd level), 1 hour (5th level), 8 hours (7th level), or 24 hours (9th level). When you cast this spell using a spell slot of 2nd level or higher, the number of times you can use the reaction before the spell ends early for you increases by 1 for each slot level above 1st.
Classes: Bard, Bard, Cleric, Cleric, Druid, Druid, Sorcerer, Sorcerer, Wizard, Wizard

Shielding Word
RGttYRp293
Level 2 Abjuration
Casting Time: Reaction, which you take when a creature within range that you can see is hit by an attack from an attacker you can see or fails a Strength or Dexterity saving throw
Range: 30 feet
Components: V
Duration: 1 round
With a word, you coat a creature in a shimmering shield that absorbs the energy of incoming blows. The creature gains 15 temporary hit points the instant before it takes the triggering damage. These hit points last until the start of the creature's next turn.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, you can choose to either increase the range of the spell by 30 feet or increase the number of temporary hit points gained by 5, for each slot level above 2nd.
Classes: Bard, Bard, Bender (Earth), Cleric, Cleric, Paladin, Paladin, Sorcerer, Sorcerer, Tamer

Slatestorm
RGttYRp293
Level 4 Conjuration
Casting Time: Action
Range: Self
Components: V, M (a thin piece of slate)
Duration: Concentration, up to 1 minute
Razor-sharp shards of slate flit about you in a lacerating whirlwind until the spell ends. Each creature that starts its turn within 5 feet of you or enters a space within 5 feet of you for the first time on its turn takes 3d8 slashing damage.
When you cast this spell, and as an action on subsequent turns, you can cause slate to fire out from you in a 15-foot cone. Each creature in the area must make a Dexterity saving throw, taking 3d8 slashing damage on a failure, or half as much damage on a success.
At Higher Levels. When you cast this spell using a spell slot of 5th level or higher, the damage increases by 1d8 for each slot level above 4th.
Classes: Bender (Earth), Druid, Druid, Ranger, Ranger, Wizard, Wizard

Smokescreen
RGttYRp293
Conjuration Cantrip
Casting Time: Action
Range: Self
Components: V, S, M (a puffball mushroom)
Duration: Concentration, up to 1 round
You spew a thick cloud of dense black smoke that forms a 5-foot-diameter, 10-foot-high cylinder centred on you that lasts until the start of your next turn. The smoke heavily obscures its area. When you cast the spell, you can choose whether the cloud remains in the location where you cast it or if it moves with you, centred on you.
When you reach higher levels, the size of the cloud you can create with this spell increases. When you reach 5th level, the cloud has a maximum diameter and height of 15 feet; at 11th level this increases to 25 feet; and at 17th level this increases to 40 feet. You choose how big the cloud is in each dimension up to this maximum each time that you cast it.
Classes: Bard, Bard, Bender (Air), Druid, Druid, Sorcerer, Sorcerer, Tamer, Wizard, Wizard

Snakebite
RGttYRp294
Level 2 Conjuration
Casting Time: Action
Range: Self
Components: V, S, M (some sand)
Duration: Concentration, up to 1 minute
You conjure a sinuous, fanged snake of shifting dirt and sliding sand that moves with you, wielding it like an extension of your body for the duration. When you conjure the snake and as a bonus action on your subsequent turns, you can cause one of the following effects with it:
Earthroot. The snake coils around you or a willing creature of your choice within 30 feet of you as a fortification of earth. Until the start of your next turn, the affected creature automatically succeeds on ability checks and saving throws to avoid being moved against its will or knocked prone.
Tetanus Tooth. The snake turns into a long, jagged tooth, stabbing at a creature within 20 feet of you. Make a melee spell attack against the target. On a hit, it takes 1d6 piercing damage and 1d6 poison damage, and it must succeed on a Constitution saving throw or be poisoned until the end of your next turn.
Sandstorm. The snake disintegrates into a cloud of fine particles, surging towards a creature within 30 feet of you. The target must succeed on a Constitution saving throw or be blinded until the start of your next turn.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the poison damage from the Tetanus Tooth option increases by 1d6 for each slot level above 2nd.
Classes: Bender (Earth), Druid, Druid, Ranger, Ranger, Sorcerer, Sorcerer, Wizard, Wizard

Soften Descent
RGttYRp294
Transmutation Cantrip
Casting Time: Reaction, which you take when you are about to hit a surface after falling
Range: Self
Components: S
Duration: Instantaneous
With a gesture, you cause an updraft in the air, slowing your descent. You ignore the first 30 feet when calculating falling damage.
This spell ignores an additional 30 feet of falling damage when you reach 5th level (60 feet), 11th level (90 feet), and 17th level (120 feet).
Classes: Bard, Bard, Bender (Air), Druid, Druid, Sorcerer, Sorcerer, Tamer, Wizard, Wizard

Spark
RGttYRp295
Evocation Cantrip
Casting Time: Action
Range: 60 feet
Components: V, S
Duration: Instantaneous
A spark of bright light arcs from you to a creature within range. Make a ranged spell attack against the target. On a hit, the target takes 1d8 lightning damage. On a critical hit, the target is also blinded until the end of its next turn.
The spell creates more than one spark when you reach higher levels: two sparks at 5th level, three sparks at 11th level, and four sparks at 17th level. You can direct the sparks at the same target or at different ones. Make a separate attack roll for each spark.
Classes: Bender (Fire), Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Steelskin
RGttYRp295
Level 4 Transmutation (biomancy)
Casting Time: Action
Range: Touch
Components: V, S, M (a steel figurine)
Duration: 10 minutes
You reinforce a willing creature's skin with the tenacity and strength of steel. For the spell's duration, the target's base AC is 19 (a shield's benefits apply as normal), and, at the start of each of the target's turns it gains 2d6 temporary hit points. When the spell ends, the target loses any remaining temporary hit points granted by this spell.
At Higher Levels. When you cast this spell using a spell slot of 5th level or higher, the temporary hit points increase by 1d6 for each slot level above 4th.
Classes: Bender (Earth), Druid, Druid, Ranger, Ranger, Sorcerer, Sorcerer, Tamer, Wizard, Wizard

Sundering Sky
RGttYRp295
Level 4 Evocation
Casting Time: Action
Range: Self
Components: V, S
Duration: Instantaneous
With a flourish and a rush of air, you leap up to 60 feet to an unoccupied space you can see, landing with a thunderous boom that can be heard 600 feet away. Each creature within 10 feet of the space from which you jumped must make a Strength saving throw or be pushed 10 feet away from that space and knocked prone. Each creature within 20 feet of where you land must make a Dexterity saving throw, taking 5d10 thunder damage on a failure, or half as much damage on a success.
At Higher Levels. When you cast this spell using a spell slot of 5th level or higher, the distance you can leap increases by 30 feet, and the damage increases by 1d10, for each slot level above 4th.
Classes: Bender (Air), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Switcheroo
RGttYRp296
Level 3 Transmutation
Casting Time: Action
Range: 90 feet
Components: V, S
Duration: Instantaneous
You attempt to switch places with a Large or smaller target within range that you can see. The target must succeed on a Charisma saving throw or instantly teleport to your space whilst you teleport to the one it previously occupied.
The spell fails if there is not enough space to accommodate either of the teleporting creatures. A willing creature can choose to fail the saving throw.
At Higher Levels. When you cast this spell using a spell slot of 4th level or higher, the range of this spell increases by 30 feet for each slot level above 3rd. The maximum size of creature you can target increases to Huge when cast at 6th level or higher, and to Gargantuan when cast at 9th level.
Classes: Bard, Bard, Bender (Air), Cleric, Cleric, Sorcerer, Sorcerer, Tamer, Warlock, Warlock, Wizard, Wizard

Tempestuous Transformation
RGttYRp296
Level 4 Transmutation
Casting Time: Action
Range: Self
Components: V, S
Duration: Concentration, up to 10 minutes
You endow yourself with the shapeless fluidity of the wind. Until the spell ends, you can't cast spells, and you gain the following benefits:
- You have a flying speed of 40 feet.
- You can move through gaps as small as 1 inch wide without squeezing, and your movement doesn't provoke opportunity attacks.
- You have resistance to bludgeoning, lightning, piercing, slashing, and thunder damage.
When you cast the spell and as a bonus action on your subsequent turns for the duration, you can force one creature you can see within 30 feet of you to make a Dexterity saving throw, as a stormy blast extends from you toward it. The target takes 2d8 lightning damage and 2d8 thunder damage on a failed save, or half as much damage on a successful one.
When this spell ends, you must succeed on a DC 15 Constitution saving throw or gain 1 level of exhaustion.
Classes: Bender (Air), Druid, Druid, Sorcerer, Sorcerer

The Bends
RGttYRp296
Level 3 Transmutation (biomancy)
Casting Time: Action
Range: 90 feet
Components: V, S
Duration: Instantaneous
You assault the internal chemistry of a creature you can see within range, causing bubbles of nitrogen to precipitate in its blood, forcing it to make a Constitution saving throw. On a failed save, the target takes 5d8 poison damage and is poisoned for 1 minute. On a successful save, the target takes half as much damage and isn't poisoned. If the target is completely submerged in water, increase the damage dice from d8s to d10s.
The target can repeat the saving throw at the end of each of its turns, ending the effect on a success.
At Higher Levels. When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d8 for each slot level above 3rd.
Classes: Bender (Water), Druid, Druid, Sorcerer, Sorcerer, Warlock, Warlock, Wizard, Wizard

Wanyūdō's Fury
RGttYRp297
Level 2 Evocation
Casting Time: Action
Range: Self
Components: S
Duration: Instantaneous
With a series of looping cartwheels and magic-enhanced flips, you move up to 30 feet in a straight line, your hands and feet spewing jets of flame. This movement does not provoke opportunity attacks. When you move within 5 feet of a creature, that creature must make a Dexterity saving throw, taking 4d6 fire damage on a failed save, or half as much damage on successful one. A creature can only be forced to make this saving throw once on each turn.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the distance you can move increases by 10 feet, and the damage increases by 1d6, for each slot level above 2nd.
Classes: Bender (Fire), Ranger, Ranger, Sorcerer, Sorcerer

Water Whip
WotKp214
Transmutation Cantrip
Casting Time: Action
Range: 60 feet
Components: V, S
Duration: Instantaneous
Choose a source of water that you can see within range that has a volume of at least 4 pints. Make a melee spell attack against a creature within 30 feet of the source of water. On a hit, the target takes 1d6 slashing damage and, if the creature is Large or smaller, you can force it to make a Strength saving throw, pulling it up to 10 feet towards a point on the surface of the source of water on a failure.
The spell's damage increases by 1d6 and the distance it can pull a target increases by 5 feet when you reach 5th level (2d6 and 15 feet), 11th level (3d6 and 20 feet), and 17th level (4d6 and 25 feet).
Classes: Bender (Water), Druid, Druid, Sorcerer, Sorcerer, Wizard, Wizard

White Water Wall
WotKp215
Level 5 Conjuration
Casting Time: Action
Range: 120 feet
Components: V, S, M (a perfectly round pebble)
Duration: Concentration, up to 1 minute
You create a wall of raging, turbulent water filled with debris, which lasts for the duration. You can make the wall up to 60 feet long, 20 feet high, and 5 feet thick, or make a ringed wall up to 20 feet in diameter, 20 feet high, and 5 feet thick. The wall is opaque, and ranged attacks can't pass through it.
If the wall cuts through a creature's space when it appears, or a creature enters the wall's space, the creature takes 3d10 bludgeoning damage and must make a Strength saving throw. A Huge or larger creature automatically succeeds on this saving throw. On a failure, the creature ceases to be grappled if it is grappled and becomes entrained by the water. An entrained creature can't breathe and has a speed of 0 feet.
An entrained creature that uses its action to make a Strength check against your spell save DC and succeeds is pushed 5 feet out of the wall, exiting prone. A creature that starts its turn in the wall takes 3d10 bludgeoning damage as it is battered by the turbulent flow and debris.
White Water Whip. As a bonus action on your turn, you can cause a tendril of white water to grab at a creature within 10 feet of the wall. That creature must succeed on a Strength saving throw or take 3d10 slashing damage and, if it is Large or smaller, be pulled into the wall where it becomes entrained by it.
At Higher Levels. When you cast this spell using a spell slot of 6th level or higher, the damage increases by 1d10 for each slot level above 5th. When you use a spell slot of 7th level or higher, the wall's maximum length also increases by 30 feet, its thickness increases by 5 feet, and the size of creature that automatically succeeds on the Strength saving throw and can be pulled by White Water Whip increases by one for each two slot levels above 5th (to Gargantuan at 7th level and all creatures at 9th level).
Classes: Bender (Water), Druid, Druid, Sorcerer, Sorcerer, Wizard, Wizard

Wind Drake
WotKp215
Level 1 Conjuration
Casting Time: Action
Range: Self
Components: V, S, M (a dandelion seedhead)
Duration: Concentration, up to 1 minute
You conjure a tempestuous drake of spiralling wind that moves with you, wielding it as an extension of your body for the duration. When you conjure the drake and as a bonus action on your subsequent turns, you can cause one of the following effects with it:
Thunder Strike. The drake slams into a creature or object within 20 feet of you with a deafening boom. Make a melee spell attack against the target. On a hit, the target takes 1d6 thunder damage.
Vortex Grapple. The drake billows towards a Large or smaller creature within 20 feet of you, attempting to encase it in a vortex of air. The target must succeed on a Dexterity saving throw or be restrained for the duration, or until you use another effect of the wind drake. A target can use an action to make a Strength or Dexterity check against your spell save DC, escaping the drake on a success and ending the spell.
Windstrider. The drake forms a whirling eddy at your feet, increasing your speed by 10 feet and preventing your movement from provoking opportunity attacks. This effect lasts until the start of your next turn.
At Higher Levels. When you cast this spell using a spell slot of 2nd level or higher, the damage from the Thunder Strike option increases by 1d6, and the Windstrider option's bonus to your speed increases by 10 feet, for each slot level above 1st.
Classes: Bender (Air), Druid, Druid, Ranger, Ranger, Sorcerer, Sorcerer, Wizard, Wizard

Wind Strike
WotKp215
Level 2 Transmutation
Casting Time: Action
Range: Self
Components: S
Duration: Instantaneous
With a blast of air, you leap up to 30 feet before making one unarmed strike or melee attack with a weapon you are holding. You can make two attacks if you have the Extra Attack class feature. On a hit, each attack deals an extra 1d8 thunder damage.
At Higher Levels. When you cast this spell using a spell slot of 3rd level or higher, the distance you can leap increases by 15 feet, and each attack deals an extra 1d8 thunder damage on a hit, for each slot level above 2nd.
Classes: Bender (Air), Paladin, Paladin, Ranger, Ranger, Wizard, Wizard
`;
