/* G8MES word banks.
   words: single words only (used by Catchphrase and 25 Words). s = simple, t = tricky.
   pic:   drawable items, phrases allowed (Pictionary).
   taboo: [word, ...five words you can't say].
   rule:  5 Second Rule prompts, no commas inside a prompt.
   wave:  Wavelength spectrums written Left|Right, separated by commas.
   five:  extra 25 Words banks (short phrases allowed). A words bank with skip: "five" is left out of 25 Words. */
window.G8 = {
  words: {
    "Animals": {
      s: `dog, cat, horse, cow, pig, sheep, goat, duck, chicken, rooster, rabbit, mouse, rat, lion, tiger, bear, wolf, fox, deer, moose, elephant, giraffe, zebra, monkey, gorilla, kangaroo, koala, panda, penguin, dolphin, whale, shark, octopus, turtle, frog, snake, lizard, crocodile, eagle, owl, parrot, bat, bee, ant, spider, butterfly, beaver, skunk, squirrel, raccoon, hamster, camel, seal, crab, snail, worm, fish, bird, puppy, kitten, pony`,
      t: `platypus, armadillo, chameleon, flamingo, hedgehog, porcupine, narwhal, walrus, jellyfish, seahorse, scorpion, tarantula, mongoose, meerkat, wolverine, lemur, sloth, anteater, pelican, vulture, cobra, piranha, stingray, manatee, orangutan, cheetah, hyena, rhinoceros, hippopotamus, caribou, lynx, badger, otter, ferret, mantis, caterpillar, salamander, iguana, toucan, peacock, albatross, barracuda, chinchilla, coyote, dragonfly, gazelle, grasshopper, lobster, mosquito, ostrich, panther, pigeon, starfish, swan, termite, tortoise, warthog, yak, leopard, buffalo, antelope, bison, stork, cricket, firefly, eel`
    },
    "Food & Drink": {
      s: `pizza, burger, pasta, sandwich, salad, soup, bread, cheese, butter, egg, bacon, sausage, pancake, waffle, cereal, toast, cookie, cake, pie, donut, candy, chocolate, popcorn, pretzel, chips, fries, nachos, taco, burrito, sushi, rice, noodles, chicken, steak, apple, banana, orange, grapes, strawberry, watermelon, pineapple, carrot, potato, tomato, corn, pickle, ketchup, mustard, milk, juice, lemonade, smoothie, water, pudding, jelly, honey, syrup, lemon, cherry, pear, peach, peanut, muffin, cupcake, sprinkles, gum, lollipop, yogurt, celery, onion, garlic, pepper, salt, sugar`,
      t: `poutine, avocado, broccoli, cauliflower, zucchini, asparagus, cucumber, eggplant, pomegranate, blueberry, raspberry, cantaloupe, mango, kiwi, coconut, cinnamon, vanilla, mayonnaise, spaghetti, lasagna, dumpling, croissant, bagel, brownie, marshmallow, licorice, caramel, tofu, hummus, guacamole, salsa, quesadilla, meatball, casserole, omelette, pepperoni, sourdough, baguette, macaroni, oatmeal, granola, jalapeno, mushroom, spinach, cabbage, radish, turnip, pumpkin, squash, pecan, almond, cashew, walnut, pistachio, espresso, cappuccino, gravy, barbecue, popsicle, sorbet, gelato, tiramisu, cheesecake, shortbread, crepe, biscuit, scone`
    },
    "Sports & Games": {
      s: `hockey, soccer, baseball, basketball, football, tennis, golf, swimming, running, skating, skiing, snowboarding, bowling, boxing, wrestling, volleyball, badminton, gymnastics, dodgeball, tag, hopscotch, chess, checkers, puzzle, cards, trophy, medal, goalie, referee, coach, team, score, goal, net, puck, racket, helmet, whistle, stadium, race, frisbee, kickball, cartwheel, bat, glove, skates, sled, pool, dice, board`,
      t: `lacrosse, curling, archery, fencing, rugby, cricket, decathlon, marathon, triathlon, offside, penalty, umpire, bobsled, javelin, discus, kayaking, rowing, surfing, snorkeling, sprint, hurdles, biathlon, gymnast, defenseman, forfeit, overtime, playoffs, tournament, championship, scoreboard, bleachers, mascot, warmup, dribble, tackle, fumble, rebound, slapshot, touchdown, strikeout, bullseye, dartboard, monopoly, scrabble, sudoku, crossword, backgammon, dominoes, trivia, charades, jenga, pinball, arcade, joystick, quarterback, linebacker, shortstop, dugout`
    },
    "School": {
      s: `teacher, student, desk, pencil, eraser, marker, ruler, notebook, binder, backpack, locker, homework, test, quiz, recess, bell, library, gym, cafeteria, principal, classroom, whiteboard, calculator, scissors, glue, crayon, paper, book, chalk, class, grade, lesson, lunch, bus, playground, hallway, folder, textbook, dictionary, globe, map, project, reading, writing, spelling, art, music, tape, stapler`,
      t: `agenda, assignment, curriculum, substitute, detention, semester, graduation, yearbook, assembly, announcement, kindergarten, worksheet, protractor, highlighter, sharpener, report, rubric, essay, paragraph, vocabulary, punctuation, grammar, thesaurus, presentation, deadline, attendance, uniform, counselor, custodian, secretary, volunteer, fundraiser, permission, newsletter, bulletin, timetable, schedule, examination, scholarship, tutor, valedictorian, homeroom, cubby, portfolio, conference, carpool, orientation, mathematics, geography, history, science, literature, composition, intermission, dismissal, tardy, absent, locker`
    },
    "Math": {
      s: `number, add, subtract, multiply, divide, plus, minus, equals, zero, ten, hundred, thousand, million, half, double, triple, fraction, circle, square, triangle, rectangle, line, angle, graph, shape, count, even, odd, sum, total, problem, answer, measure, length, height, weight, money, dollar, penny, nickel, dime, quarter, clock, pattern, groups, dozen, pair, tally`,
      t: `decimal, percent, equation, variable, exponent, probability, perimeter, diameter, hypotenuse, parallel, integer, numerator, denominator, quotient, product, factor, multiple, prime, average, median, mode, range, symmetry, polygon, pentagon, hexagon, octagon, cylinder, sphere, cube, pyramid, radius, circumference, area, volume, geometry, algebra, calculus, fibonacci, infinity, coordinate, ratio, rate, proportion, estimate, sequence, inequality, rounding, remainder, billion, trillion, negative, positive, histogram, axis, diagonal, perpendicular, vertex, reflection, rotation, translation, congruent, tessellation, abacus, array, expression`
    },
    "Science": {
      s: `atom, cell, plant, rock, planet, moon, sun, star, magnet, battery, electricity, light, sound, gravity, volcano, experiment, microscope, lab, goggles, fossil, dinosaur, bone, muscle, heart, brain, seed, root, leaf, flower, soil, water, ice, steam, gas, liquid, solid, energy, heat, cold, force, push, pull, speed, shadow, rainbow, thermometer, telescope, rocket, robot`,
      t: `photosynthesis, molecule, oxygen, hydrogen, carbon, nitrogen, electron, proton, neutron, nucleus, chromosome, bacteria, virus, evolution, ecosystem, habitat, predator, prey, herbivore, carnivore, omnivore, decomposer, mitochondria, hypothesis, conclusion, observation, chemical, reaction, solution, mixture, compound, element, friction, velocity, momentum, pressure, density, mass, orbit, eclipse, galaxy, asteroid, meteorite, erosion, sediment, tectonic, magma, mineral, crystal, atmosphere, climate, fertilizer, pollination, germination, metamorphosis, hibernation, migration, camouflage, adaptation, genetics, laboratory, centrifuge, beaker, pipette, circuit`
    },
    "Nature & Weather": {
      s: `tree, flower, grass, river, lake, ocean, mountain, forest, beach, island, rain, snow, wind, storm, cloud, rainbow, thunder, lightning, sunshine, fog, hill, valley, pond, stream, sand, leaf, branch, bush, cave, field, garden, sunset, sunrise, fire, smoke, ice, frost, puddle, mud, dust, breeze, hail, sleet, season, spring, summer, autumn, winter, mist, sky, wave, shore, waterfall`,
      t: `tornado, hurricane, blizzard, avalanche, glacier, canyon, earthquake, tsunami, drought, humidity, meadow, swamp, tundra, desert, jungle, geyser, cliff, iceberg, monsoon, typhoon, flood, wildfire, landslide, rainforest, prairie, savanna, wetland, marsh, oasis, archipelago, peninsula, plateau, boulder, pebble, stalactite, thunderstorm, drizzle, downpour, forecast, temperature, barometer, evergreen, maple, pine, oak, birch, cedar, willow, bamboo, cactus, fern, moss, wildflower, dandelion, tulip, sunflower, daisy, orchid`
    },
    "Home": {
      s: `bed, couch, table, chair, lamp, door, window, kitchen, bathroom, fridge, stove, oven, sink, toilet, shower, bathtub, mirror, pillow, blanket, towel, floor, ceiling, wall, roof, stairs, garage, basement, attic, closet, drawer, shelf, carpet, curtain, television, remote, fence, yard, porch, chimney, bedroom, dishes, spoon, fork, knife, plate, bowl, cup, pot, pan, broom, mop, soap, toothbrush, toothpaste, shampoo`,
      t: `chandelier, thermostat, dishwasher, vacuum, doorbell, furnace, doormat, doorknob, hammock, mattress, nightstand, dresser, bookcase, ottoman, recliner, wardrobe, laundry, hamper, detergent, plunger, toaster, blender, kettle, colander, spatula, ladle, whisk, tongs, grater, cutlery, napkin, tablecloth, coaster, drainpipe, skylight, balcony, patio, deck, shed, mailbox, driveway, sprinkler, lawnmower, rake, toolbox, hammer, screwdriver, wrench, pliers, drill, nails, sandpaper, paintbrush, extension, outlet, switch, lightbulb, faucet`
    },
    "Clothing": {
      s: `shirt, pants, shorts, socks, shoes, boots, hat, scarf, mittens, gloves, jacket, coat, hoodie, sweater, jeans, dress, skirt, pajamas, belt, tie, glasses, watch, cap, toque, vest, sandals, slippers, sneakers, purse, wallet, ring, necklace, bracelet, earrings, apron, costume, mask, swimsuit, underwear, raincoat, helmet, uniform, jersey`,
      t: `cardigan, sunglasses, bandana, overalls, suspenders, turtleneck, leggings, tuxedo, blazer, corduroy, denim, flannel, polyester, velvet, sequins, ribbon, zipper, buttons, velcro, shoelaces, hemline, tracksuit, windbreaker, parka, snowsuit, galoshes, stilettos, loafers, headband, barrette, tiara, crown, cape, kilt, sari, kimono, poncho, bowtie, handkerchief, mukluks, backpack, briefcase, umbrella, pendant, cufflinks`
    },
    "Jobs & People": {
      s: `doctor, nurse, teacher, farmer, pilot, chef, firefighter, police, driver, builder, artist, singer, dancer, actor, baker, dentist, vet, coach, cashier, waiter, barber, soldier, sailor, clown, magician, judge, lawyer, mayor, king, queen, janitor, cook, cowboy, fisherman, photographer, reporter, scientist, astronaut, mom, dad, baby, brother, sister, grandma, grandpa, uncle, aunt, cousin, friend, neighbour, twin, teenager, adult, child, boy, girl, man, woman`,
      t: `electrician, plumber, architect, accountant, veterinarian, journalist, librarian, mechanic, carpenter, engineer, paramedic, pharmacist, surgeon, detective, programmer, designer, biologist, geologist, meteorologist, archaeologist, zookeeper, lifeguard, bartender, babysitter, welder, butcher, florist, jeweler, tailor, locksmith, roofer, landscaper, receptionist, manager, director, producer, comedian, influencer, streamer, ancestor, sibling, relative, toddler, infant, bully, hero, villain, celebrity, champion, genius, rookie, veteran, rival, partner, guardian, stranger, volunteer, inventor, explorer, politician, president, ambassador`
    },
    "Places": {
      s: `school, park, store, mall, hospital, airport, zoo, museum, library, bank, church, restaurant, farm, castle, bridge, city, town, village, house, apartment, hotel, cafe, bakery, theatre, cinema, arena, pool, beach, playground, station, harbour, market, office, factory, garage, jail, tower, street, road, highway`,
      t: `stadium, aquarium, skyscraper, lighthouse, cemetery, observatory, warehouse, laundromat, courthouse, embassy, monastery, cathedral, mosque, temple, palace, fortress, dungeon, pyramid, colosseum, skatepark, arcade, planetarium, greenhouse, orchard, vineyard, ranch, barn, silo, dock, pier, marina, intersection, roundabout, tunnel, overpass, sidewalk, crosswalk, subway, terminal, suburb, metropolis, downtown, neighbourhood, campsite, cottage, mansion, igloo, shack, bunker`
    },
    "Canada": {
      s: `maple, beaver, moose, hockey, igloo, canoe, loonie, toonie, poutine, Toronto, Ottawa, Vancouver, Montreal, Calgary, Alberta, Ontario, Quebec, Yukon, Niagara, Raptors, Leafs, toque, Mountie, syrup, snow, Canada, eh, sorry, Timbits, Zamboni, goose, Arctic, Gretzky, Drake`,
      t: `Saskatchewan, Manitoba, Nunavut, Newfoundland, Halifax, Winnipeg, Edmonton, Mounties, Rideau, Whistler, Banff, Terry, Parliament, Confederation, anthem, Inuit, Cree, Ojibwe, Haida, totem, Inukshuk, Labrador, Yellowknife, Regina, Saskatoon, Victoria, Fredericton, Charlottetown, Whitehorse, Iqaluit, Hamilton, Kitchener, Mississauga, Markham, Vaughan, Brampton, Muskoka, Algonquin, Klondike, Rockies, Prairies, tundra, caribou, lynx, chinook, aurora, loon, Bluenose, Wendat, Huron, Superior, Ontario, Manitoulin, Stanley, Maritimes`
    },
    "Technology": {
      s: `phone, computer, laptop, tablet, keyboard, mouse, screen, camera, headphones, speaker, battery, charger, internet, email, text, video, game, app, website, password, robot, printer, television, radio, microphone, wire, plug, button, click, photo, selfie, emoji, search, link, file, folder, power, signal`,
      t: `algorithm, download, bluetooth, hashtag, streaming, podcast, drone, hologram, router, wireless, software, hacker, hardware, browser, cursor, pixel, gigabyte, firewall, encryption, robotics, server, database, program, coding, binary, malware, spam, avatar, livestream, filter, notification, playlist, bandwidth, upload, username, touchscreen, console, smartwatch, satellite, webcam, scanner, glitch, lag, buffering, screenshot, wallpaper, keyboard, trackpad, motherboard, processor, virtual, simulation, algorithm`
    },
    "Music & Movies": {
      s: `song, guitar, piano, drum, violin, band, singer, concert, movie, cartoon, actor, music, dance, radio, stage, show, audience, clap, rap, rock, pop, jazz, flute, trumpet, tune, beat, rhythm, lyrics, popcorn, ticket, theatre, screen, camera, star, hero, comedy, horror, album, speaker, microphone`,
      t: `orchestra, saxophone, soundtrack, harmonica, ukulele, cello, choir, drummer, symphony, karaoke, trombone, clarinet, accordion, bagpipes, xylophone, tambourine, maracas, harp, banjo, melody, harmony, chorus, encore, soloist, conductor, composer, musician, audition, rehearsal, spotlight, backstage, curtain, script, director, sequel, trailer, premiere, animation, documentary, tragedy, musical, ballet, opera, improv, mime, puppet, autograph, paparazzi, blockbuster, screenplay, intermission`
    },
    "Vehicles & Travel": {
      s: `car, bus, truck, train, bike, boat, ship, plane, helicopter, rocket, taxi, ambulance, tractor, skateboard, scooter, wagon, sled, van, jeep, subway, tram, canoe, kayak, raft, wheel, engine, road, map, ticket, airport, vacation, trip, luggage, suitcase, driver, pilot, tire, horn, seatbelt`,
      t: `submarine, motorcycle, parachute, passport, destination, runway, monorail, ferry, caboose, snowmobile, limousine, trolley, rickshaw, gondola, hovercraft, zeppelin, blimp, glider, jetpack, hitchhiker, itinerary, souvenir, customs, boarding, turbulence, altitude, cockpit, propeller, pedal, handlebars, odometer, speedometer, steering, windshield, bumper, headlights, tourist, backpacker, expedition, voyage, pilgrimage, layover, carpool, commute, detour, roadtrip, caravan, locomotive`
    },
    "Body & Health": {
      s: `head, hand, foot, arm, leg, eye, ear, nose, mouth, teeth, tongue, hair, finger, knee, elbow, heart, brain, toe, neck, back, chin, lip, cheek, skin, bone, blood, nail, belly, thumb, face, shoulder, doctor, nurse, medicine, bandage, hospital, sick, cough, sneeze, fever, germ, tooth, smile, sleep, exercise`,
      t: `eyebrow, ankle, forehead, kidney, stomach, skeleton, muscle, wrist, spine, eyelash, earlobe, knuckle, heel, palm, nostril, throat, lungs, liver, intestine, artery, vein, pulse, skull, ribcage, vaccine, thermometer, crutches, stethoscope, prescription, allergy, asthma, injury, sprain, fracture, concussion, stitches, antibiotic, hygiene, sanitizer, posture, stretching, dentist, orthodontist, braces, retainer, eyeglasses, hearing, vitamins, nutrition`
    },
    "Actions": {
      s: `run, jump, swim, sing, dance, laugh, cry, sleep, eat, drink, read, write, draw, throw, catch, kick, climb, walk, talk, shout, whisper, sit, stand, clap, wave, hug, push, pull, spin, hop, skip, crawl, fly, fall, open, close, cut, paint, cook, wash, sweep, build, dig, tie, knock, point, smile, wink, yawn, sneeze, snap, blow, pour`,
      t: `stumble, tiptoe, squint, shrug, giggle, tickle, wobble, hiccup, juggle, snore, stomp, gallop, sprint, waddle, slither, leap, lunge, pounce, swerve, dodge, balance, flinch, gasp, sigh, mumble, stutter, babble, bounce, dribble, somersault, twirl, shiver, tremble, sneak, stretch, scratch, fidget, procrastinate, celebrate, negotiate, demonstrate, investigate, exaggerate, imagine, concentrate, hesitate, apologize, interrupt, volunteer, collaborate, multitask, daydream, eavesdrop, photobomb, moonwalk`
    },
    "Feelings & Describing": {
      s: `happy, sad, angry, tired, hungry, scared, excited, sleepy, silly, funny, loud, quiet, big, small, tall, short, fast, slow, hot, cold, wet, dry, soft, hard, sweet, sour, smelly, dirty, clean, old, new, heavy, light, dark, bright, kind, mean, shy, brave, lazy`,
      t: `nervous, jealous, embarrassed, grumpy, confused, exhausted, proud, awkward, anxious, curious, disappointed, frustrated, furious, hilarious, gigantic, enormous, microscopic, slippery, sticky, fuzzy, bumpy, squishy, crunchy, rusty, shiny, fragile, ancient, generous, stubborn, clumsy, mysterious, ridiculous, fabulous, thrilled, relieved, overwhelmed, suspicious, sarcastic, polite, rude, energetic, grateful, lonely, optimistic, pessimistic, impatient, mischievous, cheerful, gloomy, dizzy`
    },
    "Fantasy": {
      s: `dragon, wizard, witch, ghost, monster, robot, alien, pirate, ninja, princess, knight, king, queen, giant, fairy, unicorn, zombie, vampire, mermaid, elf, troll, magic, spell, wand, castle, treasure, sword, shield, crown, superhero, villain, cape, mask, genie, angel, devil, skeleton, mummy`,
      t: `goblin, phoenix, sorcerer, werewolf, gargoyle, centaur, griffin, Bigfoot, leprechaun, dungeon, potion, enchanted, prophecy, quest, kingdom, sorceress, warlock, minotaur, cyclops, hydra, kraken, yeti, banshee, poltergeist, scarecrow, gremlin, pixie, imp, ogre, dwarf, hobbit, wraith, sphinx, pegasus, basilisk, chimera, necromancer, apprentice, legend, mythology, folklore, curse, amulet, talisman, cauldron, broomstick`
    },
    "Space": {
      s: `sun, moon, star, planet, Earth, Mars, rocket, astronaut, galaxy, comet, alien, orbit, space, sky, night, telescope, UFO, spaceship, crater, launch`,
      t: `Jupiter, Saturn, asteroid, satellite, eclipse, meteor, constellation, supernova, Mercury, Venus, Neptune, Uranus, Pluto, nebula, spacesuit, countdown, gravity, universe, cosmos, lunar, solar, quasar, blackhole, shuttle, probe, rover, module, capsule, cosmonaut, telescope, Hubble, Orion, Polaris, equinox, solstice, zodiac, meteorite, planetarium`
    },
    "World": {
      s: `Canada, Mexico, Brazil, Egypt, China, Japan, India, Italy, France, Germany, Australia, Africa, Asia, Europe, America, Antarctica, Arctic, Pacific, Atlantic, London, Paris, Rome, Tokyo, Spain, Russia, Ireland, England, Scotland, Hawaii, Florida, Texas, California, Greece, Cuba, Jamaica`,
      t: `Madagascar, Argentina, Switzerland, Greenland, Iceland, Morocco, Thailand, Vietnam, Indonesia, Philippines, Netherlands, Kenya, Nigeria, Peru, Chile, Colombia, Bahamas, Poland, Turkey, Israel, Jordan, Pakistan, Nepal, Mongolia, Korea, Sweden, Norway, Finland, Denmark, Portugal, Venezuela, Ecuador, Sahara, Himalayas, Amazon, Nile, Everest, Alps, Caribbean, Mediterranean, Siberia, Tibet, Cairo, Beijing, Moscow, Berlin, Madrid, Sydney, Dubai, Istanbul, Bangkok, Singapore, Zimbabwe, Ethiopia, Tanzania, Ukraine, Hungary`
    },
    "Holidays": {
      s: `Halloween, Christmas, Easter, birthday, party, gift, cake, candle, balloon, present, Santa, reindeer, turkey, pumpkin, costume, candy, fireworks, parade, wedding, graduation, Valentine, card, ribbon, snowman, stocking, Hanukkah, Diwali, Eid`,
      t: `Ramadan, Thanksgiving, confetti, pinata, anniversary, celebration, tradition, ceremony, festival, carnival, Kwanzaa, Passover, Remembrance, poppy, mistletoe, eggnog, gingerbread, menorah, lantern, sparkler, champagne, reunion, banquet, invitation, decorations, streamers, resolution, countdown, tinsel, ornament, wreath, shamrock, cranberry, stuffing, trick, treat`
    },
    "Winter Holidays": {
      skip: "five",
      s: `snow, snowman, snowball, snowflake, sled, mitten, scarf, toque, boots, icicle, skate, Santa, elf, reindeer, sleigh, chimney, stocking, present, bow, ribbon, wrapping paper, Christmas tree, star, angel, bell, candle, cookie, candy cane, gingerbread, milk, hot chocolate, marshmallow, turkey, ham, pie, eggnog, carol, jingle, gift, card, lights, ornament, wreath, tinsel, holly, pine cone, fireplace, blanket, pajamas, igloo, penguin, polar bear, North Pole, Rudolph, Frosty, Grinch, naughty list, nice list, wish, party, fireworks, countdown, midnight, calendar, dreidel, menorah, latkes, snow day, shovel, hockey, toboggan, snow angel, cinnamon, sugar cookie, icing, sprinkles, family, hug, cozy, nutcracker, toy, workshop, Christmas Eve, New Year, winter break, December, ugly sweater, mistletoe, sweater, chocolate, music, holiday, winter, cold, ice, gloves, jacket, hot tub, mall, shopping, box, tape, scissors, sing, dance, movie night`,
      t: `Kwanzaa, Boxing Day, solstice, poinsettia, chestnut, fruitcake, shortbread, nutmeg, peppermint, figgy pudding, yule log, advent calendar, garland, nativity, manger, Bethlehem, shepherd, wise men, frankincense, gelt, sufganiyot, Maccabees, shamash, kinara, Scrooge, Tiny Tim, Jack Frost, Mrs. Claus, Krampus, Saint Nicholas, Kris Kringle, Buddy the Elf, Whoville, Cindy Lou Who, Home Alone, Polar Express, Sugar Plum Fairy, ballet, carollers, cider, snowshoe, frostbite, hibernate, blizzard, avalanche, slush, frost, sleet, snowplow, Zamboni, ice fishing, curling, figure skating, chalet, cabin, lodge, resolution, noisemaker, Times Square, ball drop, Auld Lang Syne, Lunar New Year, regifting, gift card, receipt, wish list, unwrap, gift tag, stocking stuffer, chocolate coins, secret Santa, white elephant, potluck, leftovers, cranberry sauce, mashed potatoes, gravy, tourtiere, butter tart, Nanaimo bar, maple taffy, peppermint bark, gingerbread house, cookie cutter, candlelight, Las Posadas, pinata, Feliz Navidad, Ho Ho Ho, Dasher, Prancer, Vixen, Comet, Cupid, Blitzen, snow globe, music box, toy soldier, rocking horse, train set, teddy bear, snowdrift, windchill, earmuffs, long johns, thermostat, frozen pipes, Olaf, Elsa, Charlie Brown, Grandma, sparkling juice, confetti, tradition, celebration`
    },
    "Things": {
      s: `ball, book, bottle, box, brush, bucket, camera, candle, clock, cup, fork, spoon, knife, plate, key, lock, rope, string, tape, glue, coin, ring, bag, basket, bell, flag, paper, pen, mug, umbrella, chair, wheel, hammer, nail, shovel, toy, doll, kite, balloon, flashlight, magnet, mirror, pillow, scissors, ladder, sticker, envelope, stamp, letter, backpack, crayon, button, needle, thread, pillow, candle, bubble, blanket`,
      t: `kaleidoscope, stethoscope, boomerang, harpoon, trampoline, thermos, compass, hourglass, telescope, microscope, binoculars, periscope, lantern, anchor, barrel, crate, pail, funnel, pulley, lever, gadget, gizmo, contraption, souvenir, trophy, statue, sculpture, vase, tapestry, matches, candlestick, toolbox, typewriter, abacus, parachute, frisbee, whistle, megaphone, metronome, pendulum, prism, lens, bellows, anvil, scaffold, tripod, thimble, locket, crowbar, hatchet, ziplock, lanyard, clipboard, spinner, fidget`
    }
  },

  five: {
    "Winter Holidays": {
      s: `hot chocolate, candy cane, snowball fight, building a snowman, ugly sweater, gingerbread house, Christmas tree, Santa's sleigh, wrapping presents, holiday lights, winter break, snow day, ice skating, Christmas morning, milk and cookies, stocking, reindeer, elf, North Pole, snow angel, sledding hill, mittens, toque, fireplace, Frosty the Snowman, Rudolph, the Grinch, Home Alone, Elf the movie, The Polar Express, New Year's Eve, fireworks, countdown, menorah, dreidel, latkes, eggnog, turkey dinner, holiday party, secret Santa, gift card, wish list, Santa Claus, Mrs. Claus, snowflake, icicle, penguin, polar bear, igloo, toboggan, Jingle Bells, Frozen, Olaf, Charlie Brown, Boxing Day, winter concert, pajamas, Christmas Eve, mall Santa, gingerbread man, sugar cookies, cozy blanket, apple cider, holiday card, wrapping paper, chimney, wreath, mistletoe, ornament, star on top, tinsel, snow shovel, snow boots, winter coat, frozen lake, hockey rink, snowplow, candy, presents, bows, chocolate, marshmallows, Santa's elves, Christmas carol, Christmas lights, sleeping in, family dinner, snowman's carrot nose, hot soup, frozen fingers, sled, scarf, holiday movie, wrapping paper mess, school holiday party, snow fort, Christmas morning photo, opening presents`,
      t: `Scrooge, A Christmas Carol, The Nutcracker, Kwanzaa, kinara, Hanukkah gelt, Festival of Lights, Maccabees, sufganiyot, yule log, winter solstice, advent calendar, nativity scene, three wise men, Bethlehem, poinsettia, fruitcake, figgy pudding, roasting chestnuts, Boxing Day sale, New Year's resolution, Auld Lang Syne, the ball drop, Times Square, Lunar New Year, Las Posadas, Saint Nicholas, Krampus, Jack Frost, Kris Kringle, Twelve Days of Christmas, partridge in a pear tree, Deck the Halls, Silent Night, Feliz Navidad, Jingle Bell Rock, Rudolph's red nose, Santa's workshop, naughty or nice list, white elephant exchange, regifting, stocking stuffer, chocolate coins, peppermint bark, butter tarts, Nanaimo bars, tourtiere, maple taffy, cranberry sauce, holiday leftovers, food bank donation, toy drive, Santa Claus parade, holiday light tour, snow globe, music box, toy soldier, Sugar Plum Fairy, Whoville, Cindy Lou Who, Buddy the Elf, Kevin McCallister, Charlie Brown's tree, the Grinch's heart growing, Frosty's magic hat, blizzard, frostbite, hibernation, snowshoeing, cross-country skiing, curling, ice fishing, outdoor rink, Zamboni, holiday travel, airport delay, staying up late, New Year's Day, polar bear swim, sparkling juice, party hat, noisemaker, confetti, family photo, matching pajamas, cookie exchange, carolling, eight nights, shamash, Christmas dinner, winter wonderland, ugly sweater contest, gift receipt, Black Friday, Cyber Monday, holiday concert, Jingle Bells on recorder, North Pole post office, letter to Santa, reindeer games, elf on the shelf, All I Want for Christmas, holly jolly, Let It Snow, Winter Olympics`
    }
  },
  pic: {
    "Animals": {
      s: `cat, dog, fish, bird, snake, spider, rabbit, elephant, giraffe, penguin, pig, cow, horse, duck, frog, turtle, butterfly, bee, whale, shark, lion, monkey, snail, owl, crab, bat, mouse, sheep, chicken, bear, ladybug, dinosaur, dolphin, zebra`,
      t: `octopus, kangaroo, peacock, flamingo, jellyfish, hedgehog, porcupine, seahorse, scorpion, armadillo, chameleon, beaver, moose, skunk, swan, sloth, walrus, dragonfly, caterpillar, parrot, rhinoceros, camel, starfish, narwhal, platypus, T. rex, woodpecker, squirrel, lobster, gorilla, pelican, rooster`
    },
    "Food": {
      s: `pizza, apple, banana, cookie, ice cream, hot dog, hamburger, cake, donut, egg, carrot, cheese, corn, popcorn, watermelon, pancakes, sandwich, grapes, lollipop, pie, french fries, strawberry, pineapple, cupcake, bread, cherry, pear, lemon, candy, taco, toast, milk carton`,
      t: `spaghetti, sushi, pretzel, avocado, broccoli, birthday cake, coconut, croissant, waffle, pomegranate, cotton candy, gingerbread man, lasagna, burrito, pumpkin pie, hot chocolate, sprinkles, bubble tea, tomato soup, salad, mushroom, peanut butter, maple syrup, baguette, cereal bowl, ice cream sundae, honeycomb, wedding cake`
    },
    "Objects": {
      s: `house, key, clock, book, chair, door, bed, cup, shoe, hat, glasses, umbrella, lamp, ball, phone, scissors, kite, balloon, flag, bell, ladder, candle, envelope, backpack, ring, crown, television, table, pencil, toothbrush, sock, guitar, bucket, bone, gift`,
      t: `telescope, lightbulb, hourglass, wheelbarrow, trampoline, microscope, compass, toaster, vacuum cleaner, treasure chest, lawn mower, drum set, camera, binoculars, boomerang, tent, parachute, fire extinguisher, hammock, mailbox, snow globe, lantern, typewriter, sewing machine, stapler, calculator, headphones, remote control, skateboard, laundry basket, bunk bed, piggy bank, picture frame, shopping cart, wrecking ball, dream catcher`
    },
    "Nature & Places": {
      s: `sun, moon, star, cloud, rain, rainbow, mountain, tree, flower, beach, island, river, snowman, volcano, waterfall, cave, desert, ocean, lake, forest, fire, lightning, snowflake, leaf, rock, sunrise, igloo, castle, barn, bridge, tent, farm`,
      t: `tornado, lighthouse, glacier, canyon, eclipse, avalanche, hurricane, iceberg, windmill, pyramid, Great Wall of China, CN Tower, Eiffel Tower, skyscraper, drawbridge, tsunami, geyser, swamp, oasis, haunted house, campsite, Statue of Liberty, Niagara Falls, northern lights, sandcastle, treehouse, fort, cottage, drive-in, amusement park, rainforest, coral reef`
    },
    "Vehicles": {
      s: `car, bus, truck, train, bicycle, boat, airplane, helicopter, rocket, sled, tractor, taxi, scooter, skateboard, ambulance, fire truck, school bus, wagon, canoe, sailboat`,
      t: `submarine, hot air balloon, motorcycle, snowmobile, cruise ship, parachute, ferry, monster truck, unicycle, dump truck, hovercraft, space shuttle, dog sled, roller coaster, Ferris wheel, tow truck, cable car, pirate ship, jet ski, forklift, steam train, tank, limousine, rickshaw, zeppelin`
    },
    "Sports & Games": {
      s: `hockey, soccer, basketball, baseball, swimming, skiing, running, bowling, golf, tennis, skipping, jump rope, dodgeball, kite flying, fishing, hula hoop, yo-yo, trophy, medal, goalie, football, volleyball, skating, snowboarding, sledding, chess, dice`,
      t: `gymnastics, archery, fencing, curling, weightlifting, surfing, trampoline, tug of war, relay race, wrestling, rock climbing, limbo, skateboard trick, pole vault, javelin, diving, rowing, boxing match, tightrope, hurdles, cheerleading, figure skating, bobsled, scuba diving, slam dunk, penalty shot, high jump, Zamboni, marathon, bowling strike`
    },
    "Actions": {
      s: `sleeping, eating, running, jumping, swimming, reading, laughing, crying, dancing, singing, clapping, waving, hugging, climbing, falling, sneezing, brushing teeth, washing hands, riding a bike, painting, drinking, walking a dog, building a snowman, blowing bubbles, taking a selfie`,
      t: `juggling, sleepwalking, babysitting, shovelling snow, flossing, yawning, hiccuping, texting, photobombing, doing homework, getting a haircut, stuck in traffic, waiting in line, tripping, daydreaming, eavesdropping, tiptoeing, sunbathing, snoring, arm wrestling, roasting marshmallows, giving a speech, ice fishing, surfing the web, pulling a tooth, carving a pumpkin`
    },
    "People & Jobs": {
      s: `teacher, doctor, firefighter, police officer, farmer, chef, baby, king, queen, clown, pirate, astronaut, cowboy, nurse, artist, singer, pilot, snowman, superhero, ghost, mom, dad, soldier, scientist`,
      t: `magician, lifeguard, dentist, referee, mail carrier, detective, scarecrow, snowboarder, DJ, photographer, mechanic, plumber, librarian, ninja, mime, cheerleader, ballerina, fortune teller, barber, janitor, bodybuilder, tour guide, news reporter, weather forecaster, conductor, vampire, mummy, zombie, robot, caveman`
    },
    "Fantasy & Fun": {
      s: `ghost, robot, dragon, unicorn, alien, witch, wizard, fairy, monster, mermaid, princess, treasure, magic wand, castle, crown, Santa, snowman, pirate, spaceship, rainbow`,
      t: `vampire, werewolf, zombie, phoenix, centaur, genie, sorcerer, Bigfoot, haunted house, Loch Ness Monster, giant, time machine, flying carpet, sea monster, jack-o'-lantern, Frankenstein, tooth fairy, Easter Bunny, magic carpet, crystal ball, treasure map, secret door, spell book, cauldron, skeleton key, lost city, black hole, dinosaur skeleton`
    },
    "Canada": {
      s: `maple leaf, moose, beaver, canoe, hockey stick, igloo, loonie, Mountie, CN Tower, snowman, toque, Niagara Falls, goose, hockey net, snowshoes, snowflake`,
      t: `totem pole, poutine, Parliament, Rocky Mountains, northern lights, Terry Fox, ice fishing, Zamboni, dog sled, Inukshuk, maple syrup tap, polar bear, lacrosse stick, curling stone, Tim Hortons cup, snowmobile, Stanley Cup, canoe trip, bear in the woods, cottage dock, ice skating rink, snow plow`
    }
  },

  rule: {
    "Everyday": {
      s: `Name 3 things in a kitchen, Name 3 things you wear on your feet, Name 3 things in a backpack, Name 3 things that are round, Name 3 things you do before bed, Name 3 things in a bathroom, Name 3 things that are hot, Name 3 things that are cold, Name 3 things you plug in, Name 3 things in a car, Name 3 things you can sit on, Name 3 things that have wheels, Name 3 things you do in the morning, Name 3 things that smell good, Name 3 things in a garage`,
      t: `Name 3 things you can do with a paper clip, Name 3 things that need batteries, Name 3 things you find in a junk drawer, Name 3 things you would pack for a camping trip, Name 3 things that are sticky, Name 3 things that make noise at night, Name 3 things you can fold, Name 3 things that are made of glass, Name 3 things in a first aid kit`
    },
    "Food & Drink": {
      s: `Name 3 fruits, Name 3 vegetables, Name 3 breakfast foods, Name 3 pizza toppings, Name 3 things you put on a burger, Name 3 kinds of pasta, Name 3 snacks, Name 3 desserts, Name 3 drinks, Name 3 things that are sweet, Name 3 things that are green and edible, Name 3 foods you eat with your hands, Name 3 types of cereal, Name 3 flavours of ice cream, Name 3 sandwich fillings`,
      t: `Name 3 foods that start with the letter B, Name 3 spices, Name 3 foods from Italy, Name 3 foods you cook on a barbecue, Name 3 kinds of cheese, Name 3 foods that come in a can, Name 3 things you can make with eggs, Name 3 foods that are sour, Name 3 types of bread`
    },
    "Animals": {
      s: `Name 3 pets, Name 3 farm animals, Name 3 animals that live in the ocean, Name 3 animals with four legs, Name 3 animals that fly, Name 3 animals in the zoo, Name 3 animals with stripes, Name 3 animals that live in Canada, Name 3 animals that are black and white, Name 3 reptiles, Name 3 insects, Name 3 baby animals`,
      t: `Name 3 animals that live in the Arctic, Name 3 animals that hibernate, Name 3 animals that start with the letter S, Name 3 nocturnal animals, Name 3 animals with horns, Name 3 animals that lay eggs, Name 3 birds that cannot fly, Name 3 animals that live in the desert, Name 3 animals that are endangered`
    },
    "School": {
      s: `Name 3 school subjects, Name 3 things in a classroom, Name 3 things you write with, Name 3 places in a school, Name 3 things you carry to class, Name 3 things in a pencil case, Name 3 things you do in gym class, Name 3 school rules, Name 3 jobs at a school, Name 3 things teachers say, Name 3 things you do at recess`,
      t: `Name 3 math tools, Name 3 science lab items, Name 3 ways to study for a test, Name 3 punctuation marks, Name 3 types of triangles, Name 3 parts of speech, Name 3 things you find in a library, Name 3 types of writing, Name 3 famous scientists, Name 3 shapes with four sides`
    },
    "Sports & Games": {
      s: `Name 3 sports played with a ball, Name 3 winter sports, Name 3 summer sports, Name 3 board games, Name 3 video games, Name 3 things you do in gym class, Name 3 playground games, Name 3 sports played on ice, Name 3 team sports, Name 3 things you throw, Name 3 things you kick`,
      t: `Name 3 Olympic sports, Name 3 sports that use a net, Name 3 positions in hockey, Name 3 card games, Name 3 sports with a racket, Name 3 things in a hockey bag, Name 3 sports played in water, Name 3 things you need to play baseball, Name 3 famous Canadian athletes`
    },
    "Canada": {
      s: `Name 3 Canadian provinces, Name 3 Canadian cities, Name 3 things Canada is known for, Name 3 foods Canadians love, Name 3 things you wear in a Canadian winter, Name 3 Canadian animals, Name 3 things on a Canadian flag or coin, Name 3 winter activities`,
      t: `Name 3 Canadian territories or capitals, Name 3 Canadian lakes or rivers, Name 3 famous Canadians, Name 3 Canadian inventions, Name 3 national parks, Name 3 Canadian TV shows or movies, Name 3 Canadian musicians, Name 3 mountain ranges or landmarks in Canada`
    },
    "Fun & Silly": {
      s: `Name 3 things you would find in a movie theatre, Name 3 things at a birthday party, Name 3 superheroes, Name 3 cartoon characters, Name 3 things kids are scared of, Name 3 things that are yellow, Name 3 things that are red, Name 3 things that are blue, Name 3 things that are loud, Name 3 things that are fast, Name 3 things that are tiny, Name 3 things that are huge, Name 3 things at the beach, Name 3 things at the park, Name 3 things at a campfire`,
      t: `Name 3 things you would take to a desert island, Name 3 things that start with the letter P, Name 3 songs you know the words to, Name 3 things that are scary but fun, Name 3 words that rhyme with cat, Name 3 things you would find at a fair, Name 3 things you can do with a rope, Name 3 reasons to be late, Name 3 things that are slippery`
    },
    "People & Places": {
      s: `Name 3 jobs, Name 3 places to go on vacation, Name 3 things in a park, Name 3 stores, Name 3 countries, Name 3 kinds of weather, Name 3 types of transportation, Name 3 rooms in a house, Name 3 buildings in a town, Name 3 things you do on the weekend, Name 3 members of a family`,
      t: `Name 3 countries in Europe, Name 3 world capitals, Name 3 jobs in a hospital, Name 3 jobs that need a uniform, Name 3 famous landmarks, Name 3 oceans or seas, Name 3 languages, Name 3 jobs that work outside, Name 3 continents or deserts`
    }
  },
  wave: {
    "Everyday": {
      s: `Cold|Hot, Slow|Fast, Quiet|Loud, Small|Big, Soft|Hard, Cheap|Expensive, Boring|Exciting, Old|New, Short|Tall, Dirty|Clean, Weak|Strong, Easy|Difficult, Light|Heavy, Smooth|Rough, Useless|Useful, Ugly|Beautiful, Scary|Safe, Dull|Shiny, Dry|Wet, Sour|Sweet`,
      t: `Overrated|Underrated, Bad habit|Good habit, Normal|Weird, Embarrassing|Impressive, Wasteful|Necessary, Unhealthy|Healthy, Rare|Common, Private|Public, Messy|Organized, Lazy|Hardworking`
    },
    "School": {
      s: `Boring class|Fun class, Easy subject|Hard subject, Bad homework|Good homework, Mean teacher|Nice teacher, Quiet place|Loud place, Smart|Silly, Bad school lunch|Good school lunch, Worst day of school|Best day of school, Useless school supply|Useful school supply`,
      t: `Test|Project, Group work|Solo work, Bad excuse|Good excuse, Normal grade|Amazing grade, Tiny assignment|Huge assignment, Worst subject|Best subject, Bad study spot|Good study spot, Worst place to sit|Best place to sit`
    },
    "Food & Fun": {
      s: `Gross food|Delicious food, Bad movie|Good movie, Boring game|Fun game, Bad pizza topping|Good pizza topping, Healthy snack|Junk food, Cold drink|Hot drink, Bad song|Great song, Easy sport|Hard sport, Scary movie|Funny movie, Bad pet|Good pet, Worst weather|Best weather, Bad gift|Good gift`,
      t: `Boring hobby|Exciting hobby, Bad superpower|Good superpower, Worst chore|Best chore, Underrated food|Overrated food, Bad vacation|Great vacation, Weird animal|Normal animal, Worst job|Best job, Bad celebrity|Good celebrity, Worst holiday|Best holiday, Bad invention|Great invention`
    },
    "Feelings & Ideas": {
      s: `Sad|Happy, Nervous|Calm, Bored|Excited, Angry|Peaceful, Tired|Energetic, Shy|Outgoing, Brave|Scared, Rude|Polite, Lazy|Hardworking, Honest|Sneaky, Kind|Mean, Lucky|Unlucky`,
      t: `Bad idea|Good idea, Worst fear|Biggest dream, Forgettable|Memorable, Fair|Unfair, Risky|Safe, Silly|Serious, Temporary|Permanent, Realistic|Unrealistic`
    }
  },
  taboo: {
    s: [
      ["Snowman","snow","winter","carrot","ball","Frosty"],
      ["Pizza","cheese","pepperoni","slice","crust","Italian"],
      ["Hockey","puck","ice","stick","net","skate"],
      ["Birthday","cake","candles","party","present","age"],
      ["Library","books","read","quiet","borrow","librarian"],
      ["Basketball","hoop","dribble","court","Raptors","shoot"],
      ["Pancake","syrup","breakfast","flip","flat","batter"],
      ["Sunglasses","sun","eyes","cool","wear","shades"],
      ["Thunder","lightning","storm","loud","rain","sky"],
      ["Backpack","school","bag","carry","straps","books"],
      ["Camping","tent","fire","woods","sleep","marshmallow"],
      ["Robot","machine","metal","AI","human","program"],
      ["Rainbow","colours","rain","sky","arc","seven"],
      ["Pirate","ship","treasure","sea","eye patch","parrot"],
      ["Volcano","lava","erupt","mountain","hot","ash"],
      ["Video game","console","play","controller","Xbox","screen"],
      ["Superhero","cape","powers","villain","Marvel","save"],
      ["Dentist","teeth","cavity","drill","floss","mouth"],
      ["Popcorn","movie","kernels","butter","microwave","corn"],
      ["Elevator","floor","button","up","down","lift"],
      ["Passport","travel","country","airport","stamp","ID"],
      ["Selfie","photo","phone","camera","picture","yourself"],
      ["Trampoline","jump","bounce","springs","net","backyard"],
      ["Homework","school","assignment","teacher","due","night"],
      ["Snowboard","snow","board","mountain","ski","ride"],
      ["Chocolate","sweet","candy","cocoa","brown","bar"],
      ["Ghost","haunted","boo","spirit","spooky","dead"],
      ["Mirror","reflection","glass","face","look","bathroom"],
      ["Sleepover","pyjamas","friends","night","bed","pillow"],
      ["Swimming pool","water","swim","dive","wet","lifeguard"],
      ["Bicycle","wheels","pedal","ride","helmet","two"],
      ["Teacher","school","class","students","lesson","grade"],
      ["Bakery","bread","cake","oven","baker","pastry"],
      ["Airport","plane","flight","luggage","pilot","travel"],
      ["Zoo","animals","cage","visit","lion","keeper"],
      ["Museum","art","history","exhibit","old","visit"],
      ["Restaurant","eat","food","waiter","menu","table"],
      ["Haircut","hair","cut","barber","scissors","short"],
      ["Toothbrush","teeth","brush","paste","mouth","clean"],
      ["Alarm clock","wake","morning","sleep","ring","time"],
      ["Microwave","heat","oven","food","popcorn","warm"],
      ["Bathtub","water","bath","soap","wash","bubbles"],
      ["Fireworks","explode","sky","July","loud","colours"],
      ["Beach","sand","ocean","waves","sun","swim"],
      ["Winter","cold","snow","season","ice","December"],
      ["Summer","hot","season","sun","July","vacation"],
      ["Cellphone","call","text","screen","pocket","smart"],
      ["Ice cream","cold","cone","vanilla","dessert","scoop"],
      ["Hamburger","bun","patty","beef","fast food","cheese"],
      ["Lunchbox","food","school","sandwich","carry","lunch"],
      ["Skateboard","wheels","ride","board","trick","skate"],
      ["Tooth fairy","tooth","pillow","coin","night","lose"],
      ["Santa Claus","Christmas","reindeer","presents","North Pole","red"],
      ["Treehouse","tree","kids","wood","climb","house"],
      ["Roller coaster","ride","loops","scream","amusement park","tracks"],
      ["Escape room","lock","clues","puzzle","trapped","solve"],
      ["Wi-Fi","internet","router","password","connect","online"],
      ["Zombie","dead","brain","undead","walking","apocalypse"],
      ["Earthquake","shake","ground","tremble","plates","Richter"],
      ["Maple syrup","tree","sweet","Canada","pancakes","sap"],
      ["Fire drill","alarm","school","evacuate","outside","practice"],
      ["Scarecrow","farm","crops","straw","birds","field"],
      ["Vampire","blood","bite","Dracula","fangs","night"],
      ["Fidget spinner","toy","spin","hand","bearing","fidget"],
      ["Parade","float","march","band","street","candy"]
    ],
    t: [
      ["Procrastinate","later","delay","homework","wait","tomorrow"],
      ["Nostalgia","memories","past","remember","miss","old"],
      ["Gravity","fall","Newton","earth","pull","apple"],
      ["Democracy","vote","government","people","election","rule"],
      ["Photosynthesis","plants","sun","light","leaves","oxygen"],
      ["Friendship","friends","buddy","close","share","trust"],
      ["Sarcasm","joke","mean","opposite","tone","funny"],
      ["Deadline","due","date","time","late","finish"],
      ["Hibernate","bear","winter","sleep","cave","months"],
      ["Inflation","price","balloon","money","cost","rise"],
      ["Echo","sound","repeat","cave","voice","bounce"],
      ["Fossil","dinosaur","bones","old","rock","dig"],
      ["Constellation","stars","sky","night","shapes","Orion"],
      ["Camouflage","hide","blend","army","colours","animal"],
      ["Allowance","money","parents","weekly","chores","pocket"],
      ["Mystery","solve","clues","detective","unknown","secret"],
      ["Hurricane","storm","wind","water","category","tropical"],
      ["Recycle","bin","blue","reuse","paper","plastic"],
      ["Pollution","dirty","air","environment","smoke","garbage"],
      ["Equator","earth","line","middle","hot","hemisphere"],
      ["Archaeologist","dig","ancient","history","bones","ruins"],
      ["Interview","job","questions","answer","talk","hire"],
      ["Champion","win","first","trophy","best","title"],
      ["Ancestor","family","grandparents","past","history","before"],
      ["Blizzard","snow","storm","wind","winter","white"],
      ["Giggle","laugh","funny","little","silly","quietly"],
      ["Stopwatch","time","timer","seconds","race","clock"],
      ["Compass","north","direction","needle","map","navigate"],
      ["Hashtag","tweet","symbol","pound","social","media"],
      ["Referee","game","whistle","rules","sports","penalty"],
      ["Surprise","unexpected","shock","party","gift","jump"],
      ["Embarrassed","red","face","shy","awkward","blush"],
      ["Jealous","envy","want","green","have","friend"],
      ["Patience","wait","calm","virtue","long","slow"],
      ["Volunteer","help","free","unpaid","charity","work"],
      ["Elections","vote","ballot","candidate","prime minister","party"],
      ["Passport","travel","country","airport","stamp","ID"],
      ["Budget","money","spend","plan","save","limit"],
      ["Gossip","rumour","talk","secret","people","spread"],
      ["Rumour","gossip","heard","true","spread","story"],
      ["Brainstorm","ideas","think","group","share","creative"],
      ["Debate","argue","sides","team","topic","opinion"],
      ["Bullying","mean","hurt","school","stop","kids"],
      ["Teamwork","group","together","work","help","team"],
      ["Perseverance","try","keep","give up","hard","effort"],
      ["Compromise","agree","middle","both","give","deal"],
      ["Mindset","growth","think","attitude","brain","believe"],
      ["Respect","kind","polite","treat","others","show"],
      ["Environment","nature","earth","planet","green","world"],
      ["Population","people","number","live","city","count"],
      ["Culture","traditions","food","people","country","customs"],
      ["Immigrant","move","country","new","come","settle"],
      ["Treaty","agreement","sign","government","land","peace"],
      ["Satellite","space","orbit","signal","earth","moon"],
      ["Telescope","stars","look","space","lens","far"],
      ["Boomerang","throw","return","Australia","curved","come back"],
      ["Mosquito","bite","buzz","itchy","summer","blood"],
      ["Marathon","run","race","long","42","miles"],
      ["Sunscreen","sun","burn","lotion","skin","beach"],
      ["Hibernation","sleep","winter","bear","months","cave"],
      ["Leftovers","food","fridge","yesterday","eat","dinner"],
      ["Siblings","brother","sister","family","parents","fight"]
    ]
  },

  /* Charades: things to act out silently. Phrases allowed. */
  charades: {
    "Animals": {
      s: `dog, cat, monkey, elephant, snake, bird, frog, bear, horse, chicken, penguin, kangaroo, fish, lion, rabbit, cow, pig, spider, duck, shark, gorilla, giraffe, bat, turtle, bee, butterfly, mouse, owl, dinosaur, crab`,
      t: `octopus, flamingo, sloth, peacock, jellyfish, hedgehog, T. rex, camel, seal, rooster, woodpecker, snail, praying mantis, walrus, cheetah, dolphin, eagle, caterpillar turning into a butterfly, bull charging, cat chasing a laser, dog shaking off water, bird building a nest, squirrel burying a nut, bear catching a fish, kangaroo with a baby, cow being milked`
    },
    "Actions": {
      s: `brushing your teeth, eating spaghetti, sleeping, swimming, skiing, riding a bike, throwing a ball, dancing, playing guitar, reading a book, painting a wall, washing dishes, taking a selfie, combing your hair, mowing the lawn, shovelling snow, jumping rope, blowing bubbles, walking a dog, making a snowman`,
      t: `parallel parking, threading a needle, defusing a bomb, doing laundry, walking a tightrope, making a sandwich, carving a pumpkin, assembling furniture, wrapping a gift, texting while walking, riding a unicycle, walking into strong wind, building a sandcastle, getting a haircut, untangling headphones, flipping pancakes, changing a baby, cracking an egg, rowing a canoe, bobbing for apples, roasting a marshmallow, hammering a nail, folding a fitted sheet, slipping on ice, sneaking past a sleeping guard`
    },
    "Jobs": {
      s: `teacher, doctor, firefighter, chef, farmer, pilot, police officer, dentist, painter, baker, mail carrier, clown, singer, construction worker, barber, soldier, cowboy, nurse`,
      t: `lifeguard, DJ, news reporter, referee, plumber, window washer, orchestra conductor, barista, mime, magician, tour guide, photographer, surgeon, librarian, lumberjack, air traffic controller, auctioneer, crossing guard, zookeeper, fortune teller, game show host, weather forecaster, bodyguard, ballet dancer, mechanic`
    },
    "Sports": {
      s: `hockey, basketball, soccer, baseball, tennis, golf, swimming, bowling, boxing, skiing, skating, volleyball, running a race, football, badminton, skipping, dodgeball`,
      t: `curling, archery, fencing, gymnastics floor routine, pole vault, javelin throw, rock climbing, surfing, figure skating, weightlifting, sumo wrestling, ping pong, limbo, synchronized swimming, tug of war, high jump, hockey goalie making a save, hitting a home run, scoring a penalty shot, snowboarding, trampoline, relay race, bobsled, lacrosse, scuba diving`
    },
    "Feelings & Situations": {
      s: `happy, sad, angry, scared, surprised, sleepy, bored, excited, shy, silly, hungry, cold, hot, sick`,
      t: `embarrassed, jealous, nervous before a test, just woke up, stuck in an elevator, stepping on Lego, finding money on the ground, forgot your homework, bad haircut, waiting for the bus in the cold, losing a game, winning the lottery, caught in the rain, lost in a mall, eating something sour, hearing a spooky noise, getting a surprise party, spilling your drink, missing the last bus, just heard great news, trying not to laugh in class, brain freeze`
    },
    "Characters": {
      s: `pirate, ghost, robot, zombie, superhero, king, queen, wizard, ninja, mermaid, caveman, cowboy, astronaut, witch, fairy, snowman, Santa Claus, clown`,
      t: `vampire, mummy, werewolf, genie, Frankenstein, mad scientist, alien landing, Statue of Liberty, snowman melting, scarecrow, ballerina, knight in armour, robot running out of battery, Bigfoot, tooth fairy, evil villain laugh, secret agent, prince finding a glass slipper, giant stomping through a city, sleeping beauty, hero landing from a jump, mad hatter`
    },
    "School Life": {
      s: `raising your hand, sharpening a pencil, writing on the board, reading aloud, taking a test, packing your backpack, eating lunch, playing at recess, running in the hall, falling asleep in class`,
      t: `getting called on when you weren't listening, passing notes, the fire drill bell, group project where one person does everything, forgetting your locker combination, running late for class, giving a presentation, copying your friend's answer, the supply teacher arriving, finishing the test first, a pop quiz announcement, the last day of school, picture day, cleaning out your locker, a school dance, losing your pencil case, carrying too many books`
    }
  }
};
