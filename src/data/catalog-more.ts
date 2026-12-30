import type { AgentSeed, CategorySeed } from "@/data/catalog";

/** Master categories 49 to 86, added after the 48 locked ones. Same sample format as catalog.ts. */
export const moreSeeds: CategorySeed[] = [
  {
    slug: "customer-support-helpdesk", name: "Customer Support & Helpdesk", code: "HLP",
    blurb: "Helpers that answer customers and sort support requests.",
    caps: ["Replies to common questions", "Creates and sorts support tickets", "Shares ticket status", "Passes hard cases to your team"],
    chat: [["My order arrived broken", "I'd say sorry, note the order number and photos, and open a request for your team."], ["Which tickets are still open?", "I'd list the open tickets, oldest first, with who is handling each one."]],
    agents: [
      ["deskdolphin", "DeskDolphin", "Sorts every support ticket to the right person.", "pro", "EN HI"],
      ["replyrobin", "ReplyRobin", "Quick, polite replies to everyday questions.", "starter", "EN HI BN"],
      ["solveswan", "SolveSwan", "Guides customers through simple fixes.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "productivity-collaboration", name: "Productivity & Collaboration", code: "PRO",
    blurb: "Helpers that keep teams, meetings and files together.",
    caps: ["Writes meeting notes", "Shares files with the right people", "Tracks who is doing what", "Reminds the team about deadlines"],
    chat: [["What did we decide in the meeting?", "I'd list the decisions and who will do each task, in short points."], ["Who is working on the brochure?", "I'd check the task board and tell you the owner and the due date."]],
    agents: [
      ["syncsparrow", "SyncSparrow", "Keeps shared files and updates in one place.", "starter", "EN HI"],
      ["meetmint", "MeetMint", "Meeting notes and action points, done for you.", "pro", "EN HI"],
      ["huddlehub", "HuddleHub", "A simple team board everyone understands.", "free", "EN HI MR"],
    ],
  },
  {
    slug: "ai-automation", name: "AI & Automation", code: "AIA",
    blurb: "Helpers that take repeat work off your hands.",
    caps: ["Runs repeat tasks on time", "Moves details between forms and lists", "Sends alerts when something changes", "Suggests what to automate next"],
    chat: [["Send a report every Monday", "I'd set the report to go out each Monday morning to the people you choose."], ["What can I automate first?", "I'd look at your repeat tasks and suggest the three that save the most time."]],
    agents: [
      ["autoally", "AutoAlly", "Handles the small jobs you repeat every day.", "pro", "EN HI"],
      ["flowfox", "FlowFox", "Joins your daily steps into one smooth flow.", "premium", "EN"],
      ["taskturbo", "TaskTurbo", "Reminders and routine updates that send themselves.", "starter", "EN HI"],
    ],
  },
  {
    slug: "franchise-management", name: "Franchise Management", code: "FRN",
    blurb: "Helpers for brands with many outlets.",
    caps: ["Compares sales across outlets", "Shares brand rules with every outlet", "Answers new franchise enquiries", "Reminds about royalty dates"],
    chat: [["Which outlet did best this month?", "I'd rank your outlets by sales and show what changed since last month."], ["How do I open an outlet?", "I'd share your steps and requirements, then pass the details to your team."]],
    agents: [
      ["outletotter", "OutletOtter", "One simple view of all your outlets.", "pro", "EN HI"],
      ["brandbridge", "BrandBridge", "Shares brand rules and updates with every branch.", "starter", "EN HI GU"],
      ["royalroo", "RoyalRoo", "Royalty dates and payment reminders.", "pro", "EN HI", "u"],
    ],
  },
  {
    slug: "recruitment-staffing", name: "Recruitment & Staffing", code: "RCT",
    blurb: "Helpers for hiring agencies and staffing teams.",
    caps: ["Matches people to open jobs", "Books interviews", "Keeps applicants updated", "Tracks staff sent to clients"],
    chat: [["Find me two drivers for Monday", "I'd check who is free and has the right licence, then suggest the best matches."], ["What is my interview time?", "I'd look up the booking and share the time, place and what to bring."]],
    agents: [
      ["talentturtle", "TalentTurtle", "Matches the right people to open jobs.", "pro", "EN HI"],
      ["interviewibis", "InterviewIbis", "Books interviews and reminds everyone.", "starter", "EN HI"],
      ["shiftshark", "ShiftShark", "Knows which staff are free and where.", "starter", "EN HI TA", "u"],
    ],
  },
  {
    slug: "photography-studio", name: "Photography & Studio", code: "PHO",
    blurb: "Helpers for photographers and photo studios.",
    caps: ["Books shoots", "Shares packages and prices", "Tracks photo selection and albums", "Reminds clients about delivery dates"],
    chat: [["How much is a pre-wedding shoot?", "I'd share your packages with prices and what each one includes."], ["Is my album ready?", "I'd check the album status and tell you the expected delivery date."]],
    agents: [
      ["snapseal", "SnapSeal", "Shoot bookings and package answers.", "starter", "EN HI"],
      ["framefalcon", "FrameFalcon", "Tracks albums, prints and delivery dates.", "pro", "EN HI"],
      ["studiostag", "StudioStag", "Keeps your studio calendar clash-free.", "starter", "EN HI MR", "u"],
    ],
  },
  {
    slug: "consulting-advisory", name: "Consulting & Advisory", code: "CNS",
    blurb: "Helpers for consultants and advisory firms.",
    caps: ["Books client calls", "Prepares simple proposals", "Keeps project notes in order", "Tracks hours and follow-ups"],
    chat: [["Prepare a proposal outline", "I'd draft the goal, steps, timeline and fees from your template for you to check."], ["What did the client ask last time?", "I'd find the notes from your last call and list the open points."]],
    agents: [
      ["advisealpaca", "AdviseAlpaca", "Client calls, notes and follow-ups in order.", "pro", "EN HI"],
      ["briefbeaver", "BriefBeaver", "First drafts of proposals and reports.", "starter", "EN"],
      ["hourheron", "HourHeron", "Simple record of hours for every client.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "printing-publishing-packaging", name: "Printing, Publishing & Packaging", code: "PRT",
    blurb: "Helpers for print shops, publishers and packaging units.",
    caps: ["Gives quick print quotes", "Tracks each print job", "Checks sizes and file needs", "Reminds customers about pickup"],
    chat: [["How much for 500 visiting cards?", "I'd share your price for the paper and finish you choose, and the ready date."], ["Is my print job done?", "I'd check the job number and tell you the stage it is at."]],
    agents: [
      ["printpanda", "PrintPanda", "Quick quotes and print job updates.", "pro", "EN HI"],
      ["pagepuffin", "PagePuffin", "Keeps books and print runs on schedule.", "starter", "EN HI"],
      ["packpenguin", "PackPenguin", "Box sizes, orders and packing lists.", "starter", "EN HI GU", "u"],
    ],
  },
  {
    slug: "fashion-apparel", name: "Fashion & Apparel", code: "FSH",
    blurb: "Helpers for boutiques, tailors and clothing brands.",
    caps: ["Answers size and colour questions", "Tracks tailoring orders", "Shares new collections", "Reminds about low stock sizes"],
    chat: [["Do you have this kurta in medium?", "I'd check your stock for size and colour and suggest similar pieces."], ["When will my suit be ready?", "I'd look up the order and share the trial and delivery dates."]],
    agents: [
      ["stitchstork", "StitchStork", "Tailoring orders, trials and delivery dates.", "starter", "EN HI"],
      ["trendtiger", "TrendTiger", "Shows shoppers what is new in store.", "pro", "EN HI"],
      ["sizesquirrel", "SizeSquirrel", "Helps buyers pick the right size.", "free", "EN HI", "u"],
    ],
  },
  {
    slug: "iot-smart-devices", name: "IoT & Smart Devices", code: "IOT",
    blurb: "Helpers that watch and explain connected devices.",
    caps: ["Shows which devices are online", "Explains alerts simply", "Reminds about batteries and service", "Logs device problems"],
    chat: [["Which sensors are offline?", "I'd list the devices that stopped reporting and since when."], ["Why did I get this alert?", "I'd explain the reading that caused it and what to check first."]],
    agents: [
      ["sensorseal", "SensorSeal", "Tells you which devices need attention.", "pro", "EN HI"],
      ["gadgetgecko", "GadgetGecko", "Easy set-up help for smart devices.", "starter", "EN HI"],
      ["pingpuffin", "PingPuffin", "Simple alerts from all your sensors.", "starter", "EN"],
    ],
  },
  {
    slug: "cloud-devops", name: "Cloud & DevOps", code: "CLD",
    blurb: "Helpers for teams that run apps in the cloud.",
    caps: ["Explains server alerts", "Sums up each release", "Tracks cloud costs", "Keeps a checklist for incidents"],
    chat: [["Why is the app slow?", "I'd check recent alerts and changes and point to the likely cause."], ["What changed in the last release?", "I'd list the changes in simple words with who made them."]],
    agents: [
      ["cloudcrane", "CloudCrane", "Plain-word updates about your servers.", "pro", "EN"],
      ["deployduck", "DeployDuck", "Release checklists and summaries.", "starter", "EN"],
      ["uptimeurchin", "UptimeUrchin", "Tells the team when something needs a look.", "premium", "EN HI"],
    ],
  },
  {
    slug: "blockchain-web3", name: "Blockchain & Web3", code: "WB3",
    blurb: "Helpers that explain Web3 projects simply. Not financial advice.",
    caps: ["Explains blockchain words simply", "Answers project questions", "Shares wallet safety tips", "Keeps the community updated"],
    chat: [["What is a wallet?", "A wallet is an app that keeps the keys to your digital items. Never share its secret phrase."], ["What is new in the project?", "I'd share the latest updates your team has published."]],
    agents: [
      ["blockbadger", "BlockBadger", "Explains Web3 in everyday words.", "starter", "EN HI"],
      ["ledgerlynx", "LedgerLynx", "Keeps project updates and records tidy.", "pro", "EN"],
      ["tokentoad", "TokenToad", "Community questions answered with care.", "starter", "EN"],
    ],
  },
  {
    slug: "gaming-e-sports", name: "Gaming & E-Sports", code: "GAM",
    blurb: "Helpers for game studios, cafes and tournaments.",
    caps: ["Registers players and teams", "Shares match timings", "Answers game questions", "Books gaming cafe slots"],
    chat: [["When is the next match?", "I'd share the match time, teams and where to watch."], ["Book a console for two hours", "I'd check free slots at the cafe and confirm one for you."]],
    agents: [
      ["pixelpanther", "PixelPanther", "Tournament sign-ups and match timings.", "pro", "EN HI"],
      ["joyjackal", "JoyJackal", "Slot booking helper for gaming cafes.", "starter", "EN HI"],
      ["questquokka", "QuestQuokka", "Friendly answers for players and fans.", "free", "EN"],
    ],
  },
  {
    slug: "podcast-streaming", name: "Podcast & Streaming Media", code: "POD",
    blurb: "Helpers for podcasters and live streamers.",
    caps: ["Plans episodes", "Writes show notes", "Lists guest questions", "Shares streaming timings"],
    chat: [["Write notes for this episode", "I'd turn the main points into short show notes with timings."], ["Give me five guest questions", "I'd suggest five questions that fit the guest and your topic."]],
    agents: [
      ["micmeerkat", "MicMeerkat", "Episode ideas and guest questions.", "starter", "EN HI"],
      ["streamstarling", "StreamStarling", "Keeps your streaming schedule on time.", "pro", "EN HI"],
      ["echoelk", "EchoElk", "Show notes and titles for every episode.", "free", "EN"],
    ],
  },
  {
    slug: "mining-quarrying", name: "Mining & Quarrying", code: "MIN",
    blurb: "Helpers for mines, quarries and stone suppliers.",
    caps: ["Records daily output", "Reminds about safety checks", "Tracks trucks and loads", "Lists machine service dates"],
    chat: [["How many loads went out today?", "I'd count today's loads by truck and material."], ["Which safety checks are due?", "I'd list the checks due today and who should do them."]],
    agents: [
      ["quarryquail", "QuarryQuail", "Daily output and truck load records.", "pro", "EN HI"],
      ["oreowl", "OreOwl", "Safety check reminders for every shift.", "starter", "EN HI"],
      ["drilldingo", "DrillDingo", "Service dates for machines and drills.", "starter", "EN HI TE", "u"],
    ],
  },
  {
    slug: "oil-gas-petrochemical", name: "Oil, Gas & Petrochemical", code: "OIL",
    blurb: "Office and site helpers for oil and gas teams.",
    caps: ["Tracks tank and stock levels", "Reminds about inspections", "Plans tanker dispatch", "Keeps safety papers handy"],
    chat: [["Which tanker leaves next?", "I'd check the dispatch list and share the tanker, load and time."], ["What inspections are due?", "I'd list the inspections due this week with the site and owner."]],
    agents: [
      ["petropelican", "PetroPelican", "Tanker dispatch and stock updates.", "pro", "EN HI"],
      ["rigraccoon", "RigRaccoon", "Inspection reminders and site checklists.", "premium", "EN"],
      ["pipepython", "PipePython", "Keeps pipeline and valve records in order.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "aviation-airport", name: "Aviation & Airport Management", code: "AVI",
    blurb: "Helpers for airlines, airports and flying schools.",
    caps: ["Shares flight timings", "Answers baggage questions", "Plans ground staff duty", "Guides passengers to the right gate"],
    chat: [["Is my flight on time?", "I'd check the flight number and share the latest time and gate."], ["How much baggage can I take?", "I'd share the airline's limit for your ticket type."]],
    agents: [
      ["jetjay", "JetJay", "Flight, gate and baggage answers.", "pro", "EN HI AR"],
      ["runwayraven", "RunwayRaven", "Ground staff and duty planning.", "premium", "EN HI"],
      ["cabincrab", "CabinCrab", "Kind help for passengers before they fly.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "marine-shipping-port", name: "Marine, Shipping & Port Management", code: "MAR",
    blurb: "Helpers for shipping lines, ports and boat owners.",
    caps: ["Shares vessel timings", "Tracks containers", "Lists papers needed for shipping", "Plans loading slots"],
    chat: [["Where is my container?", "I'd check the container number and share its last update."], ["When does the ship arrive?", "I'd share the expected arrival time and berth."]],
    agents: [
      ["harborhippo", "HarborHippo", "Ship timings and loading slots.", "pro", "EN HI"],
      ["cargocod", "CargoCod", "Container updates in plain words.", "starter", "EN HI"],
      ["tidetern", "TideTern", "Papers and checklists for every shipment.", "starter", "EN", "u"],
    ],
  },
  {
    slug: "waste-recycling", name: "Waste Management & Recycling", code: "WST",
    blurb: "Helpers for waste collection and recycling teams.",
    caps: ["Plans collection rounds", "Shares pickup days", "Records weights and materials", "Explains what can be recycled"],
    chat: [["When is my next pickup?", "I'd share the pickup day for your area and what to put out."], ["Can I recycle this bottle?", "I'd tell you if it can be recycled and which bin to use."]],
    agents: [
      ["binbison", "BinBison", "Pickup days and collection rounds.", "starter", "EN HI"],
      ["reuseraven", "ReUseRaven", "Tells people what goes in which bin.", "free", "EN HI TA"],
      ["scrapstag", "ScrapStag", "Weights and rates for scrap dealers.", "pro", "EN HI", "u"],
    ],
  },
  {
    slug: "environment-climate", name: "Environmental & Climate Management", code: "ENV",
    blurb: "Helpers for green projects and environment teams.",
    caps: ["Tracks energy and water use", "Explains green rules simply", "Keeps tree and site records", "Prepares short impact reports"],
    chat: [["How much water did we use?", "I'd add up this month's readings and compare with last month."], ["How can our office go greener?", "I'd suggest a few simple changes that fit your office."]],
    agents: [
      ["greengoose", "GreenGoose", "Simple tracking of energy and water use.", "starter", "EN HI"],
      ["leaflemur", "LeafLemur", "Tree planting and site records.", "free", "EN HI"],
      ["climatecamel", "ClimateCamel", "Short, clear impact reports.", "pro", "EN", "u"],
    ],
  },
  {
    slug: "wastewater-sewer", name: "Wastewater & Sewer Infrastructure", code: "SEW",
    blurb: "Helpers for sewer, drain and treatment plant teams.",
    caps: ["Logs blockage complaints", "Plans cleaning rounds", "Records plant readings", "Reminds about pump service"],
    chat: [["My drain is blocked", "I'd note your address and the problem and send it to the right crew."], ["Which pumps need service?", "I'd list the pumps due this month with the last service date."]],
    agents: [
      ["drainduck", "DrainDuck", "Blockage complaints sent to the right crew.", "starter", "EN HI"],
      ["pumppony", "PumpPony", "Pump service dates and plant readings.", "pro", "EN HI"],
      ["sewerswift", "SewerSwift", "Cleaning rounds planned area by area.", "starter", "EN HI MR", "u"],
    ],
  },
  {
    slug: "laundry-dry-cleaning", name: "Laundry & Dry Cleaning", code: "LDY",
    blurb: "Helpers for laundries and dry cleaners.",
    caps: ["Books pickups", "Shares prices per item", "Tracks every order", "Sends ready-to-collect messages"],
    chat: [["Pick up my clothes tomorrow", "I'd offer the free pickup times and confirm one."], ["Are my clothes ready?", "I'd check your slip number and tell you when to collect."]],
    agents: [
      ["washwalrus", "WashWalrus", "Pickup and delivery for laundry orders.", "starter", "EN HI"],
      ["foldferret", "FoldFerret", "Tells customers when clothes are ready.", "free", "EN HI"],
      ["ironiguana", "IronIguana", "Item prices and order slips made easy.", "starter", "EN HI GU", "u"],
    ],
  },
  {
    slug: "food-beverage-manufacturing", name: "Food & Beverage Manufacturing", code: "FBM",
    blurb: "Helpers for food factories and drink makers.",
    caps: ["Tracks batches", "Reminds about expiry dates", "Records quality checks", "Plans raw material orders"],
    chat: [["Which batch expires first?", "I'd list your batches by expiry date so you can send the oldest first."], ["Do we have enough sugar for tomorrow?", "I'd compare your stock with tomorrow's plan and tell you."]],
    agents: [
      ["batchbear", "BatchBear", "Batch and expiry records in one place.", "pro", "EN HI"],
      ["bottlebuffalo", "BottleBuffalo", "Daily production for drink makers.", "starter", "EN HI"],
      ["reciperhino", "RecipeRhino", "Raw material lists for every recipe.", "starter", "EN HI TA", "u"],
    ],
  },
  {
    slug: "chemical-process", name: "Chemical & Process Industries", code: "CHM",
    blurb: "Helpers for chemical plants and suppliers.",
    caps: ["Keeps safety sheets handy", "Tracks batches and tanks", "Reminds about inspections", "Records dispatch details"],
    chat: [["Where is the safety sheet for this drum?", "I'd find the sheet your team uploaded and open it for you."], ["What was made on line two today?", "I'd share today's batches from line two with quantities."]],
    agents: [
      ["flaskfinch", "FlaskFinch", "Finds the right safety sheet fast.", "pro", "EN HI"],
      ["mixmoose", "MixMoose", "Batch and tank records made simple.", "starter", "EN HI GU"],
      ["valveviper", "ValveViper", "Inspection reminders for the plant.", "starter", "EN", "u"],
    ],
  },
  {
    slug: "pharma-biotech", name: "Pharmaceutical & Biotechnology", code: "PBT",
    blurb: "Helpers for medicine makers and biotech teams.",
    caps: ["Tracks batch papers", "Reminds about quality checks", "Answers distributor questions", "Keeps study schedules in order"],
    chat: [["Is this batch cleared?", "I'd check the batch papers and tell you which steps are signed off."], ["What is due in the lab this week?", "I'd list this week's checks and who is responsible."]],
    agents: [
      ["pharmapheasant", "PharmaPheasant", "Batch papers and quality check reminders.", "premium", "EN HI"],
      ["genegiraffe", "GeneGiraffe", "Keeps lab study schedules in order.", "pro", "EN"],
      ["vialvole", "VialVole", "Stock answers for medicine distributors.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "laboratory-testing", name: "Laboratory & Testing Services", code: "LAB",
    blurb: "Helpers for test labs and sample centres.",
    caps: ["Books tests and home visits", "Shares report status", "Lists how to prepare for a test", "Tracks samples"],
    chat: [["Is my report ready?", "I'd check your sample number and tell you when to expect the report."], ["Do I need to fast for this test?", "I'd share your lab's steps for that test before you come in."]],
    agents: [
      ["samplesloth", "SampleSloth", "Tracks every sample from start to report.", "pro", "EN HI"],
      ["micromouse", "MicroMouse", "Test bookings and home visit slots.", "starter", "EN HI"],
      ["reportrabbit", "ReportRabbit", "Tells people when reports are ready.", "starter", "EN HI BN", "u"],
    ],
  },
  {
    slug: "senior-elder-care", name: "Senior Living & Elder Care", code: "SNR",
    blurb: "Patient helpers for elder care homes and families.",
    caps: ["Shares daily updates with family", "Reminds about visits and meals", "Books visiting times", "Notes requests for the care team"],
    chat: [["How was Dad today?", "I'd share today's meals, walk and activities noted by the care team."], ["Can I visit on Sunday?", "I'd check the visiting hours and book a time for you."]],
    agents: [
      ["grandgoose", "GrandGoose", "Daily updates for families, kindly written.", "starter", "EN HI"],
      ["silversparrow", "SilverSparrow", "Gentle reminders through the day.", "free", "EN HI TA"],
      ["kindkoala", "KindKoala", "Visits and care requests in one place.", "pro", "EN HI", "u"],
    ],
  },
  {
    slug: "pest-control", name: "Pest Control & Fumigation", code: "PST",
    blurb: "Helpers for pest control companies.",
    caps: ["Books visits", "Answers safety questions", "Shares prices by home size", "Reminds about the next treatment"],
    chat: [["I have ants in my kitchen", "I'd ask your home size, share the price and offer free visit times."], ["Is it safe for my pets?", "I'd share your team's safety steps for homes with pets."]],
    agents: [
      ["bugbouncer", "BugBouncer", "Visit bookings for pest control teams.", "starter", "EN HI"],
      ["mothmongoose", "MothMongoose", "Reminders for the next treatment.", "free", "EN HI"],
      ["termitetapir", "TermiteTapir", "Quotes and visit records by home size.", "pro", "EN HI MR", "u"],
    ],
  },
  {
    slug: "landscaping-gardening", name: "Landscaping & Gardening Services", code: "GRD",
    blurb: "Helpers for gardeners, nurseries and landscapers.",
    caps: ["Books garden visits", "Shares simple plant care", "Plans watering and trimming", "Gives quotes for new gardens"],
    chat: [["How often should I water this plant?", "I'd share a simple watering plan for the plant and the season."], ["Trim my hedge this week", "I'd offer free visit times this week and confirm one."]],
    agents: [
      ["petalpuma", "PetalPuma", "Simple plant care for every season.", "free", "EN HI"],
      ["hedgehopper", "HedgeHopper", "Garden visits booked and remembered.", "starter", "EN HI"],
      ["lawnllama", "LawnLlama", "Quotes and plans for new gardens.", "pro", "EN HI", "u"],
    ],
  },
  {
    slug: "home-improvement-renovation", name: "Home Improvement & Renovation", code: "HIM",
    blurb: "Helpers for renovators, interior teams and home owners.",
    caps: ["Collects room details", "Prepares simple estimates", "Shares work progress", "Lists materials to buy"],
    chat: [["How much to redo my kitchen?", "I'd ask the size and finish you like, then share a rough estimate from your rates."], ["What is happening at my home today?", "I'd share today's planned work and who is coming."]],
    agents: [
      ["renoraccoon", "RenoRaccoon", "Rough estimates and progress updates.", "pro", "EN HI"],
      ["tiletortoise", "TileTortoise", "Material lists for every room.", "starter", "EN HI"],
      ["decordeer", "DecorDeer", "Collects ideas for colours and rooms.", "starter", "EN HI GU", "u"],
    ],
  },
  {
    slug: "aerospace-space", name: "Aerospace & Space Technology", code: "SPC",
    blurb: "Helpers for aerospace teams and space projects.",
    caps: ["Tracks parts and tests", "Sums up project updates", "Keeps document lists in order", "Explains space topics simply"],
    chat: [["Which tests are left?", "I'd list the open tests for this part with the planned dates."], ["Explain an orbit simply", "An orbit is the path something takes around a planet, like the Moon going around Earth."]],
    agents: [
      ["orbitotter", "OrbitOtter", "Explains space topics in simple words.", "free", "EN HI"],
      ["rocketraptor", "RocketRaptor", "Part and test tracking for project teams.", "premium", "EN"],
      ["starstarling", "StarStarling", "Project updates in short, clear notes.", "pro", "EN"],
    ],
  },
  {
    slug: "defense-military", name: "Defense & Military Operations", code: "DFN",
    blurb: "Office helpers for defence units and suppliers.",
    caps: ["Keeps duty lists tidy", "Tracks stores and equipment papers", "Answers welfare and leave questions", "Reminds about training dates"],
    chat: [["What is on my duty list?", "I'd share your duties for the week from the unit's list."], ["When is the next training?", "I'd share the date, place and what to bring."]],
    agents: [
      ["sentrysable", "SentrySable", "Duty lists and training dates.", "pro", "EN HI"],
      ["storestallion", "StoreStallion", "Tracks stores and equipment papers.", "premium", "EN HI"],
      ["valorvulture", "ValorVulture", "Welfare and leave answers for families.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "emergency-disaster", name: "Emergency & Disaster Management", code: "EMG",
    blurb: "Helpers for relief teams and control rooms.",
    caps: ["Shares safety steps", "Logs help requests", "Lists shelters and contacts", "Tracks relief supplies"],
    chat: [["Where is the nearest shelter?", "I'd share the closest shelter from your team's list. In danger, call emergency services first."], ["What should I keep ready?", "I'd share a short list: water, torch, medicines, papers and a charged phone."]],
    agents: [
      ["rescuerhino", "RescueRhino", "Logs help requests for the control room.", "pro", "EN HI"],
      ["safesalmon", "SafeSalmon", "Simple safety steps before and after.", "free", "EN HI TA BN"],
      ["alertantelope", "AlertAntelope", "Keeps shelter and supply lists current.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "political-campaign", name: "Political Campaign & Party Management", code: "POL",
    blurb: "Neutral office helpers for campaign and party teams.",
    caps: ["Keeps volunteer lists", "Plans meetings and rallies", "Notes public questions", "Shares event details"],
    chat: [["Who is free for Sunday's meeting?", "I'd list the volunteers who said yes and who has not replied."], ["Where is the next event?", "I'd share the date, time and place of the next event."]],
    agents: [
      ["rallyrabbit", "RallyRabbit", "Meetings and events planned step by step.", "pro", "EN HI"],
      ["volunteervole", "VolunteerVole", "Volunteer lists and duty reminders.", "starter", "EN HI MR"],
      ["boothbuffalo", "BoothBuffalo", "Booth-wise lists and team contacts.", "starter", "EN HI TE", "u"],
    ],
  },
  {
    slug: "parks-recreation", name: "Parks, Recreation & Attractions", code: "PRK",
    blurb: "Helpers for parks, zoos and fun attractions.",
    caps: ["Shares timings and ticket prices", "Books group visits", "Answers ride and safety questions", "Lists today's events"],
    chat: [["What time do you close?", "I'd share today's timings and the last entry time."], ["Tickets for 20 students?", "I'd share your group price and note the date you want."]],
    agents: [
      ["parkparrot", "ParkParrot", "Timings, tickets and today's events.", "starter", "EN HI"],
      ["rideram", "RideRam", "Ride rules and safety answers.", "starter", "EN HI"],
      ["picnicpossum", "PicnicPossum", "Group visits and picnic spot bookings.", "free", "EN HI GU", "u"],
    ],
  },
  {
    slug: "museums-libraries", name: "Museums, Libraries & Cultural Heritage", code: "MUS",
    blurb: "Helpers for museums, libraries and heritage sites.",
    caps: ["Shares timings and entry fees", "Finds books and exhibits", "Books guided tours", "Reminds about book returns"],
    chat: [["Do you have this book?", "I'd check the catalogue and tell you if it is on the shelf."], ["Is there a guided tour today?", "I'd share today's tour times and free places."]],
    agents: [
      ["archivealpaca", "ArchiveAlpaca", "Finds books and exhibits quickly.", "pro", "EN HI"],
      ["musemoth", "MuseMoth", "Guided tours and visitor timings.", "starter", "EN HI FR"],
      ["bookbadger", "BookBadger", "Book returns and library membership help.", "free", "EN HI BN", "u"],
    ],
  },
  {
    slug: "cold-storage", name: "Cold Storage & Temperature-Controlled Logistics", code: "CST",
    blurb: "Helpers for cold stores and chilled transport.",
    caps: ["Logs temperature readings", "Shows free storage space", "Tracks chilled deliveries", "Alerts when a reading looks wrong"],
    chat: [["Is there space for 200 crates?", "I'd check the rooms and tell you where there is space and from when."], ["Is room three cold enough?", "I'd share the last reading and tell you if it is in your set range."]],
    agents: [
      ["frostfox", "FrostFox", "Temperature readings and early warnings.", "pro", "EN HI"],
      ["chillchinchilla", "ChillChinchilla", "Shows free space in every cold room.", "starter", "EN HI"],
      ["polarpanda", "PolarPanda", "Chilled delivery updates.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "data-center-operations", name: "Data Center & Cloud Infrastructure Operations", code: "DCO",
    blurb: "Helpers for data centre and infrastructure teams.",
    caps: ["Tracks racks and equipment", "Explains power and cooling alerts", "Logs visits and work permits", "Plans maintenance windows"],
    chat: [["Which racks have free space?", "I'd list the racks with space and their power limits."], ["What maintenance is planned?", "I'd share this week's planned work with times and owners."]],
    agents: [
      ["rackraccoon", "RackRaccoon", "Knows what sits in every rack.", "pro", "EN"],
      ["coolcondor", "CoolCondor", "Explains power and cooling alerts.", "premium", "EN"],
      ["serverseal", "ServerSeal", "Visit logs and maintenance plans.", "starter", "EN HI"],
    ],
  },
];

/** Business cards, placed at the end of the master category they belong to. */
export const businessCards: Record<string, AgentSeed[]> = {
  "fleet-vehicle-management": [
    ["autoanna", "AutoAnna", "Auto Owner & Driver Management: trips, rent and daily earnings.", "starter", "EN HI TA", "d"],
    ["toto", "ToTo", "E-Rickshaw / Tuk-Tuk Management: charging, routes and earnings.", "starter", "EN HI BN", "tf"],
    ["pedalpal", "PedalPal", "Cycle Rickshaw Management: rent, repairs and daily collection.", "free", "EN HI BN", "no"],
  ],
  "telecom-communication": [
    ["rechargeraju", "RechargeRaju", "Mobile Recharge & SIM Retailer: recharges, SIMs and daily totals.", "starter", "EN HI", "s"],
    ["phonefixi", "PhoneFixi", "Mobile Repair Shop: job slips, parts and ready dates.", "starter", "EN HI", "sf"],
  ],
  "energy-utilities": [
    ["solarsaathi", "SolarSaathi", "Solar Installation & Maintenance: site visits and service dates.", "pro", "EN HI GU", "s"],
    ["batterybunty", "BatteryBunty", "Inverter & Battery Shop: warranty dates, service and exchange.", "starter", "EN HI", "f"],
  ],
  "street-vendor-mobile-commerce": [
    ["chaichampa", "ChaiChampa", "Tea Stall & Peanut Seller: daily sales, stock and credit.", "free", "EN HI", "do"],
    ["chaatchintu", "ChaatChintu", "Pani Puri & Chaat Cart: daily cost, sales and profit.", "free", "EN HI", "s"],
    ["rasraja", "RasRaja", "Sugarcane & Juice Stall: glasses sold, ice and fruit cost.", "free", "EN HI", "fo"],
    ["phoolpari", "PhoolPari", "Flower & Garland Seller: daily orders and temple supply.", "free", "EN HI TA", "df"],
    ["paanpatta", "PaanPatta", "Paan & Cold Drink Shop: stock, daily sales and credit.", "free", "EN HI", "t"],
    ["gubbaragolu", "GubbaraGolu", "Balloon & Toy Seller: stock, spots and festival sales.", "free", "EN HI", "nf"],
    ["haathelper", "HaatHelper", "Weekly Market Stall: market days, stock and earnings.", "free", "EN HI MR", "so"],
  ],
  "printing-publishing-packaging": [
    ["copycousin", "CopyCousin", "Xerox & Photocopy Shop: page counts, prices and pickups.", "free", "EN HI", "t"],
  ],
  "logistics-transportation": [
    ["porterpal", "PorterPal", "Porter & Helping Hand: bookings, loads and payments.", "starter", "EN HI", "n"],
    ["tempotara", "TempoTara", "Tempo & Mini Truck Owner: trips, diesel and driver pay.", "starter", "EN HI", "tf"],
  ],
  "domestic-help-household": [
    ["fixfriend", "FixFriend", "Painter, Plumber & Electrician: visits, rates and job lists.", "starter", "EN HI", "so"],
    ["gharguddi", "GharGuddi", "House Help & Cook Service: homes, days worked and salary.", "starter", "EN HI", "t"],
    ["chaabichetan", "ChaabiChetan", "Key Maker & Locksmith: jobs, visits and charges.", "free", "EN HI", "d"],
  ],
  "restaurant-food": [
    ["tiffintai", "TiffinTai", "Home Tiffin & Home Chef: daily menu, orders and monthly plans.", "starter", "EN HI MR", "s"],
    ["dhabadost", "DhabaDost", "Highway Dhaba: orders, daily stock and staff pay.", "starter", "EN HI", "n"],
    ["laddulala", "LadduLala", "Sweet Shop: trays made, orders and festival rush.", "starter", "EN HI", "df"],
    ["bunbablu", "BunBablu", "Small Bakery: daily baking, supply to shops and dues.", "starter", "EN HI", "so"],
    ["rasoiraju", "RasoiRaju", "Caterer & Function Cook: menu, ration list and advance.", "starter", "EN HI MR", "t"],
  ],
  "event-wedding-management": [
    ["tenttara", "TentTara", "Small Event & Tent Rental: dates, items and returns.", "starter", "EN HI", "t"],
    ["dholdost", "DholDost", "Band & Dhol Team: bookings, advance and team pay.", "free", "EN HI", "t"],
    ["bijlibeats", "BijliBeats", "Sound, Light & Generator Hire: items, dates and returns.", "starter", "EN HI", "nf"],
  ],
  "funeral-bereavement-services": [
    ["peacepetal", "PeacePetal", "Funeral Services: gentle help with arrangements and papers.", "starter", "EN HI", "d"],
  ],
  "water-ice-swimming": [
    ["snowsetu", "SnowSetu", "Snow Removal & Ice Services: calls, routes and supplies.", "starter", "EN HI", "nf"],
    ["tankertai", "TankerTai", "Water Tanker Supply: calls, trips and dues.", "starter", "EN HI MR", "df"],
    ["pumppremi", "PumpPremi", "Borewell & Hand Pump Repair: visits, parts and payments.", "starter", "EN HI", "to"],
  ],
  "community-public-welfare": [
    ["gaonguide", "GaonGuide", "Rural & Village Business Services: simple help in local words.", "free", "EN HI MR BN", "so"],
  ],
  "fashion-apparel": [
    ["stitchdost", "StitchDost", "Tailor & Alteration Shop: measurements, trial dates and dues.", "starter", "EN HI", "t"],
    ["jutajodi", "JutaJodi", "Shoe & Bag Repair: items received, charges and pickup dates.", "free", "EN HI", "nf"],
    ["sareesakhi", "SareeSakhi", "Saree Fall & Pico Centre: orders, colours and ready dates.", "free", "EN HI MR", "do"],
    ["loomlata", "LoomLata", "Handloom & Weaving Unit: yarn stock, orders and wages.", "starter", "EN HI BN", "s"],
  ],
  "beauty-salon-spa": [
    ["trimtony", "TrimTony", "Barber & Roadside Salon: turns, daily earnings and credit.", "free", "EN HI", "sf"],
    ["mehndimaya", "MehndiMaya", "Mehndi Artist: bookings, advance and event dates.", "starter", "EN HI GU", "t"],
    ["banglebina", "BangleBina", "Bangle & Cosmetic Shop: stock by size and daily sales.", "free", "EN HI", "no"],
  ],
  "laundry-dry-cleaning": [
    ["presspal", "PressPal", "Roadside Ironing Stall: clothes count per house and dues.", "free", "EN HI", "sf"],
    ["washdidi", "WashDidi", "Home Laundry Service: pickups, item count and monthly bills.", "free", "EN HI MR", "d"],
  ],
  "agriculture-farming": [
    ["dairydost", "DairyDost", "Milk Seller & Small Dairy: litres per house and monthly bills.", "free", "EN HI GU", "t"],
    ["mandimunshi", "MandiMunshi", "Vegetable Market Agent: lots, rates and farmer payments.", "pro", "EN HI MR", "nf"],
    ["poultrypal", "PoultryPal", "Poultry Farm: feed, egg count and sales.", "starter", "EN HI TE", "so"],
    ["meenmitra", "MeenMitra", "Fish Farmer & Fish Seller: catch, ice and daily rates.", "starter", "EN HI BN TA", "s"],
    ["tractortau", "TractorTau", "Tractor & Harvester Hire: hours, diesel and dues.", "starter", "EN HI", "df"],
    ["honeyhive", "HoneyHive", "Beekeeper: bee boxes, honey stock and orders.", "free", "EN HI", "to"],
  ],
  "veterinary-animal-care": [
    ["gaugopal", "GauGopal", "Cattle & Goat Keeper: feed, vaccine dates and milk record.", "free", "EN HI MR", "n"],
  ],
  "landscaping-gardening": [
    ["nurseryneem", "NurseryNeem", "Plant Nursery: plants, pots and seasonal stock.", "free", "EN HI", "sf"],
  ],
  "waste-recycling": [
    ["kabadikaka", "KabadiKaka", "Scrap Collector: weights, rates and daily payments.", "free", "EN HI", "t"],
  ],
  "e-commerce-retail": [
    ["kiranakhata", "KiranaKhata", "Kirana & General Store: credit book, stock and daily sales.", "starter", "EN HI GU", "nf"],
    ["bartanbox", "BartanBox", "Utensil Shop: stock by weight, bills and exchange.", "starter", "EN HI", "d"],
    ["hathodahub", "HathodaHub", "Hardware & Paint Shop: small parts, bills and credit.", "starter", "EN HI", "so"],
    ["copykalam", "CopyKalam", "Stationery & School Book Shop: class lists, stock and bills.", "free", "EN HI", "sf"],
    ["goldgauri", "GoldGauri", "Jewellery & Repair Shop: weight, making charges and orders.", "pro", "EN HI GU", "t"],
  ],
  "food-beverage-manufacturing": [
    ["papadpishi", "PapadPishi", "Papad & Pickle Home Unit: batches, packets and orders.", "free", "EN HI GU", "nf"],
    ["chakkichachi", "ChakkiChachi", "Flour Mill: weight, grinding charges and customer turns.", "free", "EN HI", "so"],
    ["ghaniguru", "GhaniGuru", "Small Oil Mill: seed in, oil out and sales.", "starter", "EN HI", "s"],
  ],
  "automotive-automobile": [
    ["tyretinku", "TyreTinku", "Tyre & Puncture Shop: jobs, tubes and daily earnings.", "free", "EN HI", "n"],
    ["scootersonu", "ScooterSonu", "Two-Wheeler Mechanic: job slips, parts and service dates.", "starter", "EN HI", "sf"],
    ["jhaagjojo", "JhaagJojo", "Car & Bike Wash: turns, packages and daily total.", "free", "EN HI", "f"],
    ["gearguddi", "GearGuddi", "Driving School: learners, lesson dates and fees.", "starter", "EN HI", "do"],
  ],
  "marine-shipping-port": [
    ["naavneela", "NaavNeela", "Ferry & Boat Owner: trips, passengers and repairs.", "free", "EN HI BN", "n"],
  ],
  "construction-engineering": [
    ["mazdoormunim", "MazdoorMunim", "Mason & Labour Contractor: attendance, advance and weekly pay.", "starter", "EN HI", "sf"],
    ["bhattabuddy", "BhattaBuddy", "Brick Kiln: bricks made, loads and worker pay.", "starter", "EN HI", "so"],
    ["retiraja", "RetiRaja", "Sand, Cement & Gravel Supplier: loads, rates and dues.", "starter", "EN HI", "t"],
    ["weldwali", "WeldWali", "Welding & Gate Maker: sizes, quotes and delivery dates.", "starter", "EN HI", "df"],
  ],
  "home-improvement-renovation": [
    ["lakdilalit", "LakdiLalit", "Carpenter & Furniture Maker: orders, wood cost and advance.", "starter", "EN HI", "n"],
    ["sheeshashubh", "SheeshaShubh", "Glass & Aluminium Work: sizes, quotes and fitting dates.", "starter", "EN HI", "so"],
    ["sofasaathi", "SofaSaathi", "Sofa & Mattress Repair: visits, cloth choice and charges.", "free", "EN HI", "sf"],
  ],
  "security-facility-management": [
    ["societysevak", "SocietySevak", "Housing Society Office: monthly dues, notices and repairs.", "starter", "EN HI MR", "nf"],
  ],
  "real-estate-property": [
    ["hostelhari", "HostelHari", "PG & Hostel Owner: beds, rent, food and deposits.", "starter", "EN HI", "so"],
  ],
  "religious-worship-management": [
    ["pujapal", "PujaPal", "Puja & Ceremony Booking: dates, item lists and offerings.", "free", "EN HI MR TA", "so"],
  ],
  "education-e-learning": [
    ["tuitiontara", "TuitionTara", "Home Tuition Teacher: batches, attendance and fees.", "free", "EN HI BN", "d"],
  ],
  "healthcare-hospital": [
    ["nabzneha", "NabzNeha", "Small Village Clinic: patient slips, medicines and dues.", "starter", "EN HI", "sf"],
  ],
  "finance-accounting": [
    ["bachatbehen", "BachatBehen", "Women's Savings Group: weekly savings, loans and meetings.", "free", "EN HI MR TE", "t"],
  ],
  "manufacturing-industrial": [
    ["mittimohan", "MittiMohan", "Potter & Clay Maker: pots made, festival orders and sales.", "free", "EN HI", "no"],
  ],
};
