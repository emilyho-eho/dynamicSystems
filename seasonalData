const seasonalData = [
  {
    id: "strawberry",
    name: "Strawberry",
    type: "fruit",
    image: "dynamicsystems/strawberry.png",
    varieties: [
      {
        name: "June-bearing",
        peakMonths: [4, 5, 6],
        earlyMonths: [3],
        lateMonths: [7],
        regions: ["Northeast", "Midwest", "Southeast", "West Coast"],
        currentAvailability: "June-bearing strawberries reach peak availability in May through July, with the sweetest berries appearing after warm spring days.",
        bestTime: "Peak season for the best flavor runs from late May through June — short, sweet, and worth waiting for.",
        origin: {
          inSeason: "Locally grown across the Northeast, Midwest, and Pacific Northwest. Look for berries at your farmers market this week.",
          outOfSeason: "Most U.S. strawberries this time of year are imported from California, Mexico, or Florida — picked early for shelf life, not flavor."
        },
        tip: "Look for berries that are fully red with no white shoulders and have a strong strawberry scent. If they don't smell like anything, they won't taste like much either."
      },
      {
        name: "Everbearing",
        peakMonths: [5, 6, 7, 8, 9],
        earlyMonths: [4],
        lateMonths: [10],
        regions: ["Northeast", "Midwest", "West Coast"],
        currentAvailability: "Everbearing varieties produce two to three flushes of fruit from late spring through early fall, making them available longer than June-bearers.",
        bestTime: "Best flavor comes in the first summer flush — June through July — before the heat dulls their sweetness.",
        origin: {
          inSeason: "Grown locally across much of the U.S. during summer months. Available at farmers markets and pick-your-own farms.",
          outOfSeason: "Imported from Chile, Mexico, or California when local varieties are dormant."
        },
        tip: "Smaller berries tend to be more flavorful than large ones. Don't be fooled by size at the store."
      }
    ]
  },
  {
    id: "apple",
    name: "Apple",
    type: "fruit",
    image: "dynamicsystems/apple.png",
    varieties: [
      {
        name: "Summer Varieties (Lodi, Zestar)",
        peakMonths: [6, 7, 8],
        earlyMonths: [5],
        lateMonths: [9],
        regions: ["Northeast", "Midwest", "West Coast"],
        currentAvailability: "Summer apple varieties like Lodi and Zestar reach peak availability from July through August — soft, tart, and best eaten fresh.",
        bestTime: "Peak flavor hits in mid-July through August. These varieties don't store well, so eat them quickly.",
        origin: {
          inSeason: "Grown locally across the Northeast and Midwest. Often the first apples at the farmers market each year.",
          outOfSeason: "Out-of-season apples are typically stored in controlled-atmosphere facilities — sometimes for up to a year — or imported from New Zealand and Chile."
        },
        tip: "Summer apples bruise easily and don't keep long. Buy small quantities and eat within a few days."
      },
      {
        name: "Fall Varieties (Honeycrisp, Fuji, Gala)",
        peakMonths: [8, 9, 10, 11],
        earlyMonths: [7],
        lateMonths: [12, 0, 1],
        regions: ["Northeast", "Midwest", "West Coast", "Southwest"],
        currentAvailability: "Fall apple varieties reach peak availability from September through November, with Honeycrisp leading the season and Fuji and Gala extending into winter.",
        bestTime: "September and October are the gold standard — freshly harvested, crisp, and at maximum sweetness.",
        origin: {
          inSeason: "Harvested across New York, Michigan, Washington State, and the Pacific Northwest.",
          outOfSeason: "Stored in controlled-atmosphere cold storage from the fall harvest, or imported from New Zealand and Chile during spring and summer."
        },
        tip: "A fresh-harvest apple should snap cleanly when you bite it. If it bends, it's been in storage too long."
      }
    ]
  },
  {
    id: "peach",
    name: "Peach",
    type: "fruit",
    image: "dynamicsystems/peach.png",
    varieties: [
      {
        name: "Early Season (Reliance, Redhaven)",
        peakMonths: [5, 6],
        earlyMonths: [4],
        lateMonths: [7],
        regions: ["Southeast", "Midwest", "Southwest"],
        currentAvailability: "Early season peaches like Reliance and Redhaven arrive in late May through June, signaling the true start of summer.",
        bestTime: "Peak flavor hits in June when the fruit has had enough warm days to develop full sweetness.",
        origin: {
          inSeason: "Grown in Georgia, South Carolina, and parts of the Midwest. Georgia peaches are the benchmark.",
          outOfSeason: "Imported from Chile, Spain, or South Africa during winter and early spring months."
        },
        tip: "A ripe peach should yield slightly to gentle pressure and smell intensely sweet near the stem. Never refrigerate an unripe peach — it kills the flavor."
      },
      {
        name: "Late Season (Elberta, O'Henry)",
        peakMonths: [7, 8, 9],
        earlyMonths: [6],
        lateMonths: [10],
        regions: ["Southeast", "West Coast", "Southwest", "Midwest"],
        currentAvailability: "Late season peaches like Elberta and O'Henry extend the season through August and into September — larger, juicier, and excellent for baking.",
        bestTime: "August is peak late-season peach time — the fruit is at maximum size and sugar content.",
        origin: {
          inSeason: "California produces the majority of late-season peaches, alongside Georgia and South Carolina.",
          outOfSeason: "Imported from the Southern Hemisphere — Chile and Argentina — or sold from cold storage during off months."
        },
        tip: "Late season peaches are ideal for cobblers, jams, and preserves. Their higher sugar content caramelizes beautifully when cooked."
      }
    ]
  },
  {
    id: "citrus",
    name: "Citrus",
    type: "fruit",
    image: "dynamicsystems/citrus.png",
    varieties: [
      {
        name: "Navel Orange",
        peakMonths: [0, 1, 2, 3],
        earlyMonths: [11],
        lateMonths: [4],
        regions: ["Southwest", "Southeast"],
        currentAvailability: "Navel oranges reach peak availability from December through April — one of the few fruits that is genuinely best in winter.",
        bestTime: "January through March is the sweet spot — fully developed sweetness and the easiest peeling of the season.",
        origin: {
          inSeason: "Grown in California, Florida, Arizona, and Texas. California navels are available nearly all winter.",
          outOfSeason: "Imported from Spain, South Africa, and Australia during summer months when domestic trees are not producing."
        },
        tip: "Heavier oranges have more juice. Skip the biggest ones — medium-sized navels tend to be sweeter and juicier than oversized ones."
      },
      {
        name: "Blood Orange",
        peakMonths: [0, 1, 2],
        earlyMonths: [11],
        lateMonths: [3],
        regions: ["Southwest", "West Coast"],
        currentAvailability: "Blood oranges have a short, dramatic season from December through March. Their deep red flesh develops only in cold winter nights.",
        bestTime: "January and February — the cold has deepened the color and concentrated the flavor into something between orange and raspberry.",
        origin: {
          inSeason: "Grown primarily in California and imported from Sicily, Italy, where the volcanic soil produces the most intensely colored fruit.",
          outOfSeason: "Not widely available outside their season. What you find in summer is likely from the Southern Hemisphere and rarely matches winter quality."
        },
        tip: "The redder the flesh, the more complex the flavor. Slice one open before buying if possible — pale flesh means it hasn't developed fully."
      }
    ]
  },
  {
    id: "tomato",
    name: "Tomato",
    type: "fruit",
    image: "dynamicsystems/tomato.png",
    varieties: [
      {
        name: "Cherry Tomato",
        peakMonths: [6, 7, 8],
        earlyMonths: [5],
        lateMonths: [9],
        regions: ["Northeast", "Midwest", "Southeast", "West Coast"],
        currentAvailability: "Cherry tomatoes hit peak availability in July and August when consistent heat has built up their sugar content.",
        bestTime: "Mid-July through August — warm nights mean more sugar, more flavor, more of everything a tomato should be.",
        origin: {
          inSeason: "Grown across the country in home gardens, farms, and greenhouses. Peak local availability at farmers markets in summer.",
          outOfSeason: "Most winter cherry tomatoes are grown in heated greenhouses in Canada, Mexico, or the Netherlands — technically fresh, but a shadow of the summer version."
        },
        tip: "Store tomatoes at room temperature, never in the refrigerator. Cold destroys the enzymes responsible for their flavor — this is one of the most common mistakes people make."
      },
      {
        name: "Heirloom Tomato",
        peakMonths: [7, 8, 9],
        earlyMonths: [6],
        lateMonths: [10],
        regions: ["Northeast", "Midwest", "Southeast", "West Coast"],
        currentAvailability: "Heirloom tomatoes need the most heat to develop — they arrive later than cherry tomatoes and peak in August through September.",
        bestTime: "August is heirloom season. This is the one time of year a tomato can actually be the centerpiece of a meal.",
        origin: {
          inSeason: "Grown by small farms and home gardeners across the country. Rarely shipped long distances — find them at farmers markets.",
          outOfSeason: "Heirlooms are almost never imported out of season. What you see labeled 'heirloom' in winter is usually a hybrid variety with a misleading name."
        },
        tip: "An heirloom tomato at peak season needs nothing more than salt and olive oil. If you're adding more than that, it's not at peak."
      }
    ]
  },
  {
    id: "kale",
    name: "Kale",
    type: "vegetable",
    image: "dynamicsystems/kale.png",
    varieties: [
      {
        name: "Curly Kale",
        peakMonths: [9, 10, 11, 0, 1, 2],
        earlyMonths: [8],
        lateMonths: [3],
        regions: ["Northeast", "Midwest", "West Coast", "Southeast"],
        currentAvailability: "Curly kale is a cool-weather crop that peaks from October through February. Frost actually improves its flavor by converting starches to sugar.",
        bestTime: "After the first frost — November through January — is when curly kale is at its most tender and least bitter.",
        origin: {
          inSeason: "Grown across the country in fall and winter. One of the most cold-hardy vegetables available locally in winter months.",
          outOfSeason: "Imported from California, Mexico, or Arizona during summer when local crops bolt in the heat."
        },
        tip: "Massage raw kale with a little salt and olive oil for a few minutes — it breaks down the tough fibers and makes it significantly more pleasant to eat raw."
      },
      {
        name: "Lacinato (Dinosaur) Kale",
        peakMonths: [9, 10, 11, 0, 1],
        earlyMonths: [8],
        lateMonths: [2, 3],
        regions: ["Northeast", "Midwest", "West Coast"],
        currentAvailability: "Lacinato kale peaks in fall and early winter — darker, more tender, and less bitter than curly varieties at the same time of year.",
        bestTime: "October through December when the leaves are deeply dark and the texture is at its silkiest.",
        origin: {
          inSeason: "Grown locally in fall across most of the country. A staple at winter farmers markets.",
          outOfSeason: "Sourced from California or Mexico year-round, though summer lacinato is tougher and more bitter than its winter counterpart."
        },
        tip: "Remove the tough center rib before cooking — fold the leaf in half lengthwise and strip it out in one motion. The rib takes much longer to cook than the leaf."
      }
    ]
  },
  {
    id: "squash",
    name: "Squash",
    type: "vegetable",
    image: "dynamicsystems/squash.png",
    varieties: [
      {
        name: "Summer Squash (Zucchini, Yellow)",
        peakMonths: [6, 7, 8],
        earlyMonths: [5],
        lateMonths: [9],
        regions: ["Northeast", "Midwest", "Southeast", "West Coast"],
        currentAvailability: "Summer squash peaks in July and August when warm weather accelerates growth — sometimes dramatically overnight.",
        bestTime: "July is peak summer squash season. Pick or buy them small — once they get large they become watery and flavorless.",
        origin: {
          inSeason: "Grown across virtually every region of the U.S. in summer. One of the most productive backyard garden vegetables.",
          outOfSeason: "Imported from Mexico during winter months. Available year-round but significantly blander outside of summer."
        },
        tip: "Smaller is better with summer squash. Anything longer than 6-7 inches has already started to lose its flavor and texture. At farmers markets, go for the smallest ones you can find."
      },
      {
        name: "Butternut Squash",
        peakMonths: [9, 10, 11],
        earlyMonths: [8],
        lateMonths: [0, 1],
        regions: ["Northeast", "Midwest", "Southeast", "West Coast"],
        currentAvailability: "Butternut squash is harvested in fall and stores exceptionally well through winter — peak freshness runs from September through November.",
        bestTime: "October and November — just harvested, maximum sweetness, and the flesh is at its most dense and creamy.",
        origin: {
          inSeason: "Grown across the Northeast, Midwest, and California. A staple of the fall harvest season.",
          outOfSeason: "Stored from the fall harvest and available through winter. What you buy in spring and summer is typically from cold storage, often from the previous year's crop."
        },
        tip: "A good butternut should feel heavy for its size and have a matte, not shiny, skin. Shiny skin means it was harvested too early and hasn't developed its full sweetness."
      }
    ]
  },
  {
    id: "lettuce",
    name: "Lettuce",
    type: "vegetable",
    image: "dynamicsystems/lettuce.png",
    varieties: [
      {
        name: "Romaine",
        peakMonths: [3, 4, 5, 9, 10],
        earlyMonths: [2, 8],
        lateMonths: [6, 11],
        regions: ["Northeast", "Midwest", "West Coast", "Southwest"],
        currentAvailability: "Romaine peaks in spring (April-June) and again in fall (September-October) — it thrives in cool weather and bolts in summer heat.",
        bestTime: "May and October are the two sweet spots for romaine — crisp, sweet, and with none of the bitterness that heat brings out.",
        origin: {
          inSeason: "Grown in California's Salinas Valley, Arizona, and locally across the country in spring and fall.",
          outOfSeason: "California and Arizona supply most of the U.S. year-round, though summer romaine is more prone to bitterness and wilting."
        },
        tip: "Bitter romaine is usually a sign it was grown in heat or stressed by drought. Look for tightly packed heads with pale inner leaves — that's where the sweetness lives."
      },
      {
        name: "Butter Lettuce",
        peakMonths: [3, 4, 5, 9, 10],
        earlyMonths: [2, 8],
        lateMonths: [6, 11],
        regions: ["Northeast", "Midwest", "West Coast"],
        currentAvailability: "Butter lettuce peaks in spring and fall alongside romaine — it's even more sensitive to heat and bolts quickly in summer.",
        bestTime: "April and May — before summer heat arrives — produce the most tender, buttery leaves of the year.",
        origin: {
          inSeason: "Grown locally across the country in spring and fall. Often available at farmers markets before supermarkets.",
          outOfSeason: "Greenhouse-grown year-round in the U.S., Canada, and the Netherlands. Hydroponic butter lettuce is increasingly common and consistent in quality."
        },
        tip: "Butter lettuce bruises easily — handle it gently and dress it right before serving. It wilts within minutes of being dressed."
      }
    ]
  },
  {
    id: "pepper",
    name: "Pepper",
    type: "vegetable",
    image: "dynamicsystems/pepper.png",
    varieties: [
      {
        name: "Bell Pepper",
        peakMonths: [7, 8, 9],
        earlyMonths: [6],
        lateMonths: [10],
        regions: ["Northeast", "Midwest", "Southeast", "West Coast", "Southwest"],
        currentAvailability: "Bell peppers peak in August and September when heat has fully developed their sweetness and color.",
        bestTime: "August is peak bell pepper season — red, yellow, and orange bells are at maximum sweetness because they've been left on the plant longest.",
        origin: {
          inSeason: "Grown across California, Florida, and the Midwest in summer. Red bells are simply green bells left to fully ripen.",
          outOfSeason: "Most winter bell peppers are imported from Mexico, the Netherlands, or Canada — greenhouse grown and significantly more expensive than summer peppers."
        },
        tip: "Red, yellow, and orange bell peppers are just fully ripened green peppers — sweeter, more nutritious, and worth the extra cost. Green peppers are harvested early, which is why they taste more bitter."
      },
      {
        name: "Hot Pepper (Jalapeño, Serrano)",
        peakMonths: [7, 8, 9],
        earlyMonths: [6],
        lateMonths: [10],
        regions: ["Southwest", "Southeast", "West Coast", "Midwest"],
        currentAvailability: "Hot peppers peak in August and September alongside bell peppers — heat intensifies both their flavor and their spice level.",
        bestTime: "Late August through September — maximum heat, maximum flavor. This is also prime time for making hot sauce and pickling.",
        origin: {
          inSeason: "Grown across the Southwest, California, and the Southeast. New Mexico is legendary for its late-summer chile harvest.",
          outOfSeason: "Imported from Mexico year-round. Available consistently but peak-season domestic peppers have noticeably more complexity and heat."
        },
        tip: "The heat in a jalapeño lives in the white membrane, not the seeds. Remove the membrane for a milder pepper, leave it for full heat. A jalapeño with small cracks or striations on the skin is actually riper and hotter."
      }
    ]
  },
  {
    id: "corn",
    name: "Corn",
    type: "vegetable",
    image: "dynamicsystems/corn.png",
    varieties: [
      {
        name: "Sweet Corn",
        peakMonths: [6, 7, 8],
        earlyMonths: [5],
        lateMonths: [9],
        regions: ["Northeast", "Midwest", "Southeast", "West Coast"],
        currentAvailability: "Sweet corn peaks in July and August — one of the most season-dependent vegetables, with a narrow window of true perfection.",
        bestTime: "July through mid-August is peak sweet corn season. The sugar in corn begins converting to starch within hours of picking — freshness is everything.",
        origin: {
          inSeason: "Grown across the Midwest, Northeast, and Southeast in summer. Iowa, Illinois, and New York are major producers.",
          outOfSeason: "Out-of-season corn is imported from Florida, California, or Mexico — edible but a completely different experience from summer-fresh local corn."
        },
        tip: "The older the corn, the starchier and less sweet it becomes. At a farmers market, ask when it was picked. At a supermarket, the husk should still be green and slightly damp — dry husks mean old corn."
      },
      {
        name: "Field Corn (Polenta, Grits)",
        peakMonths: [8, 9, 10],
        earlyMonths: [7],
        lateMonths: [11],
        regions: ["Midwest", "Southeast", "Northeast"],
        currentAvailability: "Field corn is harvested in late summer through fall after it has fully dried on the stalk — used for polenta, grits, tortillas, and cornmeal.",
        bestTime: "September and October when freshly milled cornmeal and grits are at their most flavorful — nutty, complex, and nothing like the shelf-stable product.",
        origin: {
          inSeason: "Grown across the Midwest and Southeast. Freshly milled products from small mills are seasonal and worth seeking out.",
          outOfSeason: "Dried and shelf-stable year-round. The dried grain stores well but freshly milled cornmeal from the current harvest is significantly more flavorful."
        },
        tip: "Freshly milled cornmeal from a small mill tastes completely different from the boxed version. Look for stone-ground grits or polenta from local mills in fall — they should be refrigerated and have a short shelf life."
      }
    ]
  }
];