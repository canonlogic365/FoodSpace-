// Food Space seed recipes, transcribed from Jonathon's recipe cards in Google Drive (Sept 2026).
// Ingredients: one per line, "## " starts a group. Steps: one per line.
// safety: app-added thermometer gates (USDA minimums), shown in Cook Mode and labelled as app-added.
window.FS_SEEDS = [
{
 id:'fried-chicken', name:'Buttermilk Fried Chicken', emoji:'🍗', hue:28, category:'Dinner',
 serves:4, yieldLabel:'~2.5–3 lb chicken (8 pieces)', prep:'1 hr 20 min', cook:'15 min',
 status:'confirmed', rating:8.5, pairsWith:'gravy-rice',
 versions:[{v:1, date:'2026-09-27', label:'Confirmed method', note:'Original card. Rated 8.5/10. Salt balance across stages not yet dialed in.',
 ingredients:`## Stage 1 — Dry season
2.5-3 lb chicken pieces (bone-in thighs/drumsticks or tenders)
2 tbsp hot sauce
1 tbsp mustard (yellow or Dijon)
1 tsp kosher salt
1 tsp black pepper
1 tsp paprika
1 tsp garlic powder
## Stage 2 — Buttermilk wet batter
1 1/2 cups buttermilk
1 cup all-purpose flour
1 tsp hot sauce (optional)
1/2 tsp paprika
1/2 tsp garlic powder
1/2 tsp black pepper
## Stage 3 — Dry dredge
2 cups all-purpose flour
2 tbsp cornstarch
1 tbsp baking powder
1 tsp salt
1 tsp black pepper
1 tsp paprika
1 tsp garlic powder
1/2 tsp cayenne (optional)`,
 steps:`Season & rest: rub chicken with hot sauce and mustard, then the dry spices. Cover and refrigerate at least 60 min (up to overnight).
Wet batter: whisk buttermilk, flour, hot sauce and spices to a thick pancake-batter consistency. Dip each piece fully.
Dry dredge: press battered chicken firmly into the dry mix. Pack it on for craggy texture, don't just roll.
Rest on a wire rack (not paper towel) 15-20 min so the coating sets. This keeps the crust from sliding off.
Preheat oil to 350-375°F. It will settle to 325-350°F once chicken goes in.
Fry dark meat 12-15 min, turning occasionally.
Check temp: pull at 165°F internal minimum. Dark meat can ride to 175-180°F for extra tenderness.
Rest 5 min on a wire rack before serving.`,
 notes:`Salt is in all 3 stages. If it comes out too salty, dial back Stage 3 first.
Buttermilk is there for lactic-acid tenderizing and thick cling. Heavy cream is NOT a direct swap.
Don't skip the post-dredge rest.`}]
},
{
 id:'gravy-rice', name:'Louisiana Brown Gravy & Rice', emoji:'🍛', hue:22, category:'Dinner',
 serves:5, yieldLabel:'Serves 4–6', prep:'10 min', cook:'45 min',
 status:'confirmed', rating:null, pairsWith:'fried-chicken', meatless:true,
 versions:[{v:1, date:'2026-09-27', label:'Confirmed method', note:'Meatless version. Knorr concentrate replaces bottled beef broth. Not yet rated.',
 ingredients:`## Roux
1/3 cup all-purpose flour
1/3 cup Wesson vegetable oil
## Holy trinity
1 medium yellow onion, diced
1 green bell pepper, diced
2-3 celery stalks, diced
3 cloves garlic, minced
## Gravy build
4 cups water + 2 tbsp Knorr concentrated beef stock
1 tbsp tomato paste
1 tbsp Worcestershire sauce
1 packet Lipton onion soup/gravy mix
1 packet Lipton beef onion gravy mix
1 bay leaf
Salt, pepper, cayenne to taste (go light)
## To serve
Cooked white rice
Chopped green onion`,
 steps:`Heat the oil alone in a heavy pot over medium until shimmering, not smoking.
Whisk in the flour and stir constantly 12-18 min until deep peanut-butter-to-chocolate brown.
Sauté the holy trinity directly in the roux 8-10 min until softened and lightly caramelized.
Stir in tomato paste and Worcestershire. Cook 1-2 min to build umami.
Dissolve the Knorr concentrate in 4 cups hot water, then whisk slowly into the roux to avoid lumps.
Stir in both Lipton packets and the bay leaf.
Simmer uncovered 25-30 min, stirring occasionally, until thick and the raw-flour taste is gone.
Taste LAST before adding salt. Knorr and both Lipton packets are already salty. Adjust pepper/cayenne.
Serve over hot white rice, garnish with green onion.`,
 notes:`Wesson oil over butter: higher smoke point for a dark roux.
Salt stacking: Knorr + 2 Lipton packets = 3 salty components.
No meat, so the dark roux, Worcestershire, tomato paste, Knorr and Lipton carry the richness.`}]
},
{
 id:'salisbury', name:'Salisbury Steak', emoji:'🥩', hue:14, category:'Dinner',
 serves:5, yieldLabel:'5–6 patties', prep:'15 min', cook:'25 min',
 status:'draft', rating:null,
 safety:[{label:'Ground beef patties', temp:160}],
 versions:[
 {v:1, date:'2026-09-15', label:'Original — beef broth', note:'Cross-checked from Serious Eats, RecipeTinEats, Southern Bite, The Chunky Chef, Whisk It Real Gud.',
 ingredients:`## Patties
1 lb ground beef, 80/20
1/2 onion, grated (juice included)
1/2 cup panko breadcrumbs
1 egg
1 garlic clove, minced
2 tbsp ketchup
1 beef bouillon cube, crumbled (or 1 tsp beef base)
1/2 tsp Worcestershire sauce
2-3 tsp Dijon mustard
Salt & pepper to taste
## Gravy
1 tbsp oil (for searing)
5 oz mushrooms, sliced
1/2 onion, finely diced
1-2 garlic cloves, minced
2 tbsp butter
3 tbsp all-purpose flour
2 cups beef broth (low sodium)
1/2 cup water (as needed)
2 tsp Dijon mustard
2 tsp Worcestershire sauce
Optional: splash of tomato paste, splash of apple cider vinegar, pat of butter`,
 steps:`Panade: grate onion over the panko and let it soak a few minutes.
Mix in beef, egg, garlic, ketchup, bouillon, Worcestershire and mustard by hand until just slightly pasty. Don't overmix.
Shape 5-6 oval patties, 3/4" thick. Dimple the center of each with your thumb.
Sear on high heat 1 min per side until deeply browned but still raw inside. Remove, keep the juices.
In the same pan, brown the mushrooms. Add onion and garlic, cook until translucent.
Melt butter, stir in flour, cook 30-60 sec.
Whisk in the beef broth gradually. Add Worcestershire, Dijon, optional tomato paste.
Return patties and juices to the gravy. Simmer 5-10 min until cooked through.
Off heat, swirl in a pat of butter and a small splash of vinegar. Adjust salt and pepper.
Serve over mashed potatoes, egg noodles or rice.`,
 notes:`Grated onion (not diced) = tender patties and better binding.
Sear hard, finish raw-centered: cooking through in the gravy keeps patties juicy.
Flat gravy = under-salted or missing acid. Fix with a vinegar splash.`},
 {v:2, date:'2026-09-15', label:'Knorr stock version', note:'Knorr concentrate replaces broth (1 1/2 tsp per cup water). Bouillon cube dropped from patties to avoid double-salting.',
 ingredients:`## Patties
1 lb ground beef, 80/20
1/2 onion, grated (juice included)
1/2 cup panko breadcrumbs
1 egg
1 garlic clove, minced
2 tbsp ketchup
1/2 tsp Worcestershire sauce
2-3 tsp Dijon mustard
Salt & pepper to taste
## Gravy
1 tbsp oil (for searing)
5 oz mushrooms, sliced
1/2 onion, finely diced
1-2 garlic cloves, minced
2 tbsp butter
3 tbsp all-purpose flour
2 cups boiling water + 1 tbsp Knorr beef concentrated stock
2 tsp Dijon mustard
2 tsp Worcestershire sauce
Optional: splash of tomato paste, splash of apple cider vinegar, pat of butter`,
 steps:`Panade: grate onion over the panko and let it soak a few minutes.
Mix in beef, egg, garlic, ketchup, Worcestershire and mustard by hand until just slightly pasty. No bouillon cube this time.
Shape 5-6 oval patties, 3/4" thick. Dimple the center of each with your thumb.
Sear on high heat 1 min per side until deeply browned but still raw inside. Remove, keep the juices.
In the same pan, brown the mushrooms. Add onion and garlic, cook until translucent.
Melt butter, stir in flour, cook 30-60 sec.
Make the stock: boil 2 cups water, shake the Knorr bottle, stir in 1 tbsp concentrate.
Whisk the Knorr stock gradually into the roux. Add Worcestershire, Dijon, optional tomato paste.
Return patties and juices to the gravy. Simmer 5-10 min until cooked through.
Off heat, swirl in a pat of butter and a small splash of vinegar. Taste before adding salt — Knorr is potent.
Serve over mashed potatoes, egg noodles or rice.`,
 notes:`If the gravy tastes thin on beefiness, add Knorr 1/2 tsp at a time.
Bouillon drop is based on salt-stacking logic, not a measured sodium comparison.`}]
},
{
 id:'meatballs', name:'Smothered Meatballs & Rice', emoji:'🧆', hue:34, category:'Dinner',
 serves:6, yieldLabel:'~18 meatballs, serves 6', prep:'20 min', cook:'40 min',
 status:'draft', rating:null,
 source:{label:"Smokin' & Grillin' with AB", url:'https://smokinandgrillinwitab.com/southern-smothered-meatballs-and-rice/'},
 versions:[{v:1, date:'2026-09-28', label:'AB recipe — not yet cooked', note:'Video and website confirmed to match. Goal: soft, restaurant-style meatballs.',
 ingredients:`## Meatballs
1/2 cup plain breadcrumbs (or crushed crackers)
1/3 cup whole milk
1 lb 80/20 ground beef
1/2 lb ground pork
1 large egg
2 cloves garlic, minced
1 tbsp Worcestershire sauce
1 tsp kosher salt
1 tsp garlic powder
1/2 tsp onion powder
1/2 tsp smoked paprika
1/2 tsp black pepper
2 tbsp neutral oil, divided
## Onion gravy
2 tbsp unsalted butter
1 large yellow onion, thinly sliced
3 tbsp all-purpose flour
2 1/2 cups low-sodium beef broth (or water + 2 1/2-4 tsp Knorr concentrate)
1 tbsp Worcestershire sauce
1/2 tsp garlic powder
1/2 tsp dried thyme
1/2 tsp black pepper
Salt to taste
## To serve
4 cups hot cooked long-grain white rice
Parsley or green onions (optional)`,
 steps:`Combine breadcrumbs and milk. Let stand 5 min until tacky. Don't skip this soak.
Add beef, pork, egg, garlic, Worcestershire and seasonings. Mix gently until just combined. Roll about 18 loose meatballs without compacting.
Heat 1 tbsp oil in a deep skillet over medium-high. Brown half the meatballs 5-6 min, turning. Don't cook through. Repeat with the rest.
Reduce to medium. Add butter and onion to the same skillet. Cook 8-10 min until soft and lightly browned.
Sprinkle in flour and cook 2 min, stirring constantly, until pasty.
Slowly whisk in the broth until smooth. Stir in Worcestershire, garlic powder, thyme and pepper. Simmer 3-4 min. Taste and adjust here.
Return meatballs and juices. Cover and simmer gently on medium-low 15-18 min, turning once, until 160°F internal. Never a hard boil.
Uncover 2-4 min if the gravy needs to thicken. Add a splash of broth if too thick.
Serve over hot rice, garnished with parsley or green onions.`,
 notes:`The panade soak is the #1 factor for soft meatballs.
Beef + pork adds fat and moisture beef alone won't give.
Fridge up to 4 days. Freezer up to 3 months. Reheat covered on low with a splash of broth.`}]
}
];
