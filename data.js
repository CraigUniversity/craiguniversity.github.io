/**
 * Craig University — Central Content & Configuration Store
 * Edit this file to update any copy, majors, stories, map pins, or Common App options.
 */
window.CRAIG = {
  site: {
    name: "Craig University",
    shortName: "Craig",
    motto: "We will learn from ourselves, others, and anything possible.",
    founded: 1874,
    addressLine1: "1874 Pegasus Way",
    addressLine2: "Chagrin Falls, OH 44022",
    phone: "(440) 555-0142",
    email: "admissions@craiguniversity.example",
    copyrightYear: 2026
  },

  nav: [
    { href: "about.html", label: "About" },
    { href: "programs.html", label: "Academics" },
    { href: "admissions.html", label: "Tuition & Aid" },
    { href: "campus.html", label: "Campus & Map" },
    { href: "commonapp.html", label: "Craig Common App" }
  ],

  infoFor: [
    { label: "Prospective Students", href: "commonapp.html" },
    { label: "Current Students", href: "programs.html" },
    { label: "Faculty & Staff", href: "campus.html#directory" },
    { label: "Parents & Families", href: "admissions.html" },
    { label: "International Students", href: "about.html#campuses" },
    { label: "Alumni", href: "admissions.html#calculator" },
    { label: "Visitors & Media", href: "campus.html#map" }
  ],

  stats: [
    { value: "1874", label: "Founded" },
    { value: "4,312", label: "Students" },
    { value: "60+", label: "Majors", dynamicMajors: true },
    { value: "145", label: "Acres (OH)" },
    { value: "3", label: "Global Campuses" },
    { value: "120k", label: "Alumni" }
  ],

  heroSlides: [
    {
      label: "Bobology",
      image: "assets/hero-student-library.jpg",
      alt: "Craig University student holding notebooks in Founders Library",
      kicker: "Academics · Ranked No. 1 Internally",
      title: "What is Bobology, and why does the world need more of it?",
      summary: "Inside Craig’s flagship interdisciplinary major: uniting systems thinking, unshakeable confidence, and practical problem-solving since 1978.",
      href: "major.html?m=Bobology",
      cta: "Explore Bobology Major"
    },
    {
      label: "AI & Autonomy",
      image: "assets/hero-bro-car.jpg",
      alt: "Craig engineering students beside autonomous campus shuttle Pegasus-1",
      kicker: "Research · 2026 Robotics & AI",
      title: "Autonomous shuttle “Pegasus-1” completes 10,000 squirrel-free quad miles.",
      summary: "Built by Craigineering and Craigputer Science undergraduates, our campus rover uses custom vision models to yield politely to students and wildlife.",
      href: "story.html?id=pegasus-1-autonomy",
      cta: "Read the Story"
    },
    {
      label: "mRNA Research",
      image: "assets/lab-mrna.jpg",
      alt: "Biocraigistry students examining mRNA samples in Craig Hall wet lab",
      kicker: "Discovery · Biocraigistry",
      title: "Biocraigistry lab unveils room-temperature mRNA stabilizer.",
      summary: "What began as an effort to keep salamander terrariums fresh has become one of Craig’s most cited biochemical breakthroughs of 2026.",
      href: "story.html?id=mrna-stabilizer",
      cta: "Read the Discovery"
    },
    {
      label: "The Pegasi",
      image: "assets/hero-pegasus.jpg",
      alt: "Bronze Pegasus statue on the Craig University plaza",
      kicker: "Campus Life · 17 Division III Teams",
      title: "Tradition in flight: explore the 145-acre Chagrin Falls campus.",
      summary: "Navigate historic brick halls, Founders Library, and the South Lawn on our interactive campus map.",
      href: "campus.html#map",
      cta: "Open Campus Map"
    }
  ],

  stories: [
    {
      id: "water-lab-cuyahoga",
      date: "December 10, 2026",
      category: "Research & Community",
      title: "New water lab gives students a closer look at the Cuyahoga",
      image: "assets/news-water-lab-2026-10.jpg",
      imageAlt: "Craig students collecting a water sample beside a river sensor station",
      summary: "A new field station turns watershed research into a hands-on learning experience for students across the sciences.",
      body: [
        "A new field station along the Cuyahoga River is giving Craig students a place to study water quality in real time. The station pairs low-cost sensors with weekly sampling trips led by faculty from biology, environmental science, and public health.",
        "Students will publish seasonal readings through the Craig Sustainability Lab and share the results with local watershed partners. The project is designed as a living classroom: every cohort will inherit the data set, improve the methods, and leave the river a little better understood."
      ],
      relatedHref: "about.html#campuses",
      relatedLabel: "Explore Craig Sustainability"
    },
    {
      id: "pegasus-workshop",
      date: "December 8, 2026",
      category: "Arts & Innovation",
      title: "Design students turn a former studio into a community makerspace",
      image: "assets/news-makerspace-2026-10.jpg",
      imageAlt: "Craig design students assembling a wooden wayfinding sign in a makerspace",
      summary: "The new Pegasus Workshop brings screen printing, small-scale fabrication, and repair into one shared campus studio.",
      body: [
        "What was once a quiet drawing studio is now the Pegasus Workshop, a shared space for screen printing, small-scale fabrication, and repair. The student-led workshop opens this month with evening hours for the campus community.",
        "The first public project is a collection of wayfinding signs for the South Quad. Students are working with facilities staff to make the signs durable, readable, and unmistakably Craig."
      ],
      relatedHref: "programs.html#catalog",
      relatedLabel: "Browse Craig Programs"
    },
    {
      id: "first-gen-welcome",
      date: "December 6, 2026",
      category: "Student Life",
      title: "First-generation graduates build a new tradition at Craig",
      image: "assets/news-first-gen-2026-09.jpg",
      imageAlt: "Craig students and alumni sharing a welcome dinner in a campus hall",
      summary: "Seniors and alumni sit beside new students to swap practical advice about office hours, internships, and the first week of college.",
      body: [
        "At the first First-Gen Welcome Dinner, seniors and alumni sat beside new students to swap practical advice about office hours, internships, and the first confusing week of college. The gathering was organized by the First-Generation Student Network.",
        "Senior Maya Alvarez said the most useful part was hearing honest stories about changing majors and asking for help. The group plans to make the dinner an annual part of Welcome Week."
      ],
      relatedHref: "campus.html#directory",
      relatedLabel: "Find Student Support"
    },
    {
      id: "observatory-reopens",
      date: "December 4, 2026",
      category: "Campus & Culture",
      title: "Observatory reopens with a season of public stargazing",
      image: "assets/news-night-sky-2026-09.jpg",
      imageAlt: "A Craig student adjusts a telescope on the rooftop observatory at blue hour",
      summary: "After a summer of repairs, the astronomy club is opening the rooftop observatory for free Friday-night viewings.",
      body: [
        "After a summer of repairs, the rooftop observatory is open again. The astronomy club will host free Friday-night viewings throughout the fall, with a rotating program of moon, planet, and deep-sky observations.",
        "No prior astronomy experience is needed. The club is also reserving a small number of seats for local middle-school groups and their families."
      ],
      relatedHref: "campus.html#traditions",
      relatedLabel: "See Campus Traditions"
    },
    {
      id: "community-clinic-hours",
      date: "November 30, 2026",
      category: "Health & Service",
      title: "Student clinic expands evening appointments for neighborhood families",
      image: "assets/news-clinic-2026-09.jpg",
      imageAlt: "Craig health students preparing a clinic room before evening appointments",
      summary: "New Wednesday evening hours make preventive care easier to reach for families near campus.",
      body: [
        "The Craig Community Health Clinic has added Wednesday evening appointments to make preventive care easier to reach for families near campus. Students in nursing, pharmacy, and social work support the clinic under licensed supervisors.",
        "The new hours are part of a broader effort to pair professional training with dependable neighborhood service. Appointments are available by phone and through the clinic’s community partners."
      ],
      relatedHref: "about.html#history",
      relatedLabel: "Learn About Craig’s Mission"
    },
    {
      id: "archive-scan-day",
      date: "November 27, 2026",
      category: "History & Traditions",
      title: "Archives invite the public to help identify a century of campus photographs",
      image: "assets/news-oral-history-2026-08.jpg",
      imageAlt: "A Craig archivist and community visitor examining historic campus photographs",
      summary: "A new community scan day helps identify the people, places, and dates in the university’s growing image collection.",
      body: [
        "Craig Archives has opened a new community scan day for photographs whose people, places, and dates are still unknown. Visitors can bring copies of family photographs or browse the archive’s growing collection of campus images.",
        "Every confirmed name or location will become part of the searchable record, helping future students see how campus life has changed and what has stayed familiar."
      ],
      relatedHref: "campus.html#traditions",
      relatedLabel: "Explore Craig Traditions"
    },
    {
      id: "bobology-ranking",
      date: "December 9, 2026",
      category: "Academics",
      title: "Bobology named No. 1 Bobology program for ninth consecutive year",
      image: "assets/hero-student-library.jpg",
      summary: "Rankings were compiled internally by the Department of Bobology after an exhaustive three-minute review.",
      body: [
        "CHAGRIN FALLS, OH — For the ninth year running, Craig University’s Department of Bobology has claimed the top spot in the annual Global Bobology Index, a distinction department faculty described as 'both expected and mathematically inevitable.'",
        "Founded in 1978 as a two-credit experimental seminar, Bobology now enrolls over 420 undergraduates and 35 doctoral fellows. Students combine organizational theory, rapid crisis improvisation, and quantitative 'Bobness' modeling.",
        "This year’s curriculum adds BOB 340: AI-Assisted Bobology, examining how large language models interpret vague executive memos without asking clarifying questions."
      ],
      relatedHref: "major.html?m=Bobology",
      relatedLabel: "View Bobology Major Page"
    },
    {
      id: "mrna-stabilizer",
      date: "December 5, 2026",
      category: "Biocraigistry",
      title: "Biocraigistry team develops room-temperature mRNA stabilizer by accident",
      image: "assets/lab-mrna.jpg",
      summary: "Researchers attempting to preserve salamander habitat samples discovered a lipid-sugar matrix that keeps mRNA viable at 72°F.",
      body: [
        "A joint undergraduate-faculty team in the College of Craigineering and Applied Craigence has published promising findings on a shelf-stable mRNA carrier formulated in Craig Hall’s basement wet lab.",
        "According to lead investigator Prof. Maya Lin-Vance, the team was originally testing polymer coatings to keep campus salamander terrariums humid over winter break when they noticed remarkable RNA stability at ambient Chagrin Falls temperatures.",
        "The discovery has already drawn interest from global cold-chain logistics partners and earned a keynote slot at the 2027 Midwest Applied Sciences Symposium."
      ],
      relatedHref: "major.html?m=Biocraigistry",
      relatedLabel: "Explore Biocraigistry"
    },
    {
      id: "craig-gpt-launch",
      date: "December 1, 2026",
      category: "Artificial Intelligence",
      title: "Craigputer Science trains campus AI exclusively on 150 years of Pegasus Books",
      image: "assets/lab-ai-library.jpg",
      summary: "The model answers every academic advising question with 99.4% confidence and recommends rubbing a bronze statue.",
      body: [
        "Students in CS 412: Applied Language Models unveiled 'CraigGPT' this week—a domain-specific assistant trained on every edition of The Pegasus Book of Traditions since 1924, Chagrin Falls weather logs, and 1874 Founders’ Day speeches.",
        "While benchmark evaluations show the model hallucinates at least one non-existent Tuesday seminar per query, student satisfaction remains high because it consistently encourages users to 'trust the mule' and 'take Butter Knives 101.'",
        "CraigGPT is currently deployed in Founders Library to help first-years locate quiet study carrels and warm pretzels."
      ],
      relatedHref: "major.html?m=Craigputer%20Science",
      relatedLabel: "Explore Craigputer Science"
    },
    {
      id: "pegasus-1-autonomy",
      date: "November 22, 2026",
      category: "Robotics",
      title: "Autonomous quad shuttle “Pegasus-1” logs 10,000 squirrel-free miles",
      image: "assets/hero-bro-car.jpg",
      summary: "The student-built electric rover navigates Chagrin Falls snow, brick walkways, and distracted midterms walkers.",
      body: [
        "Designed and maintained by undergraduates in Robotics Bay B, Craig’s autonomous campus shuttle Pegasus-1 officially crossed 10,000 autonomous miles on the Main Quad this semester.",
        "Equipped with solid-state LiDAR and a custom 'Midwest Politeness' path-planner, the vehicle automatically slows to 2 mph whenever it detects a student carrying an uncovered coffee or an unrestrained salamander.",
        "Next spring, the team plans to deploy a sibling rover at Craig’s Palo Alto Innovation Hub."
      ],
      relatedHref: "major.html?m=Craigulus%20and%20Abstract%20Math",
      relatedLabel: "Explore Craigineering"
    },
    {
      id: "applied-knowledge-gift",
      date: "November 14, 2026",
      category: "University News",
      title: "College of Applied Knowledge receives $4 million gift, donor unclear",
      image: "assets/hero-global-campus.jpg",
      summary: "Advancement confirmed the check was “very large,” “signed,” and accompanied by a note reading “for more salamanders.”",
      body: [
        "University Advancement announced a $4 million endowment gift to the College of Applied Knowledge, earmarked for undergraduate research stipends, Butter Knife studio upgrades, and expanded scholarship aid.",
        "Officials declined to speculate on the donor’s identity, noting only that the envelope arrived via pneumatic tube and smelled faintly of autumn leaves.",
        "Half of the gift will fund new Alumni Scholar Awards for incoming Class of 2031 students."
      ],
      relatedHref: "admissions.html#calculator",
      relatedLabel: "See Financial Aid & Scholarships"
    },
    {
      id: "pegasi-fall-record",
      date: "November 8, 2026",
      category: "Athletics",
      title: "Pegasi finish fall season with an official record of “honestly, fine”",
      image: "assets/athletics-field.jpg",
      summary: "Head coaches credited resilient defense, supportive fans, and a remarkably favorable non-conference schedule.",
      body: [
        "Wrapping up autumn competition across 17 Division III varsity sports, Craig Athletics Director Jordan Vance described the Pegasi’s 2026 campaign as 'honestly, fine.'",
        "Highlights included a three-game unbeaten streak on Pegasus Field, zero lost mascots during away travel, and a 98% attendance rate at post-game waffle socials."
      ],
      relatedHref: "about.html#athletics",
      relatedLabel: "About Pegasi Athletics"
    },
    {
      id: "brooks-twins-fellowships",
      date: "November 2, 2026",
      category: "Student Life",
      title: "Identical twins split Craig’s top mRNA and robotics fellowships, confuse photographers",
      image: "assets/lab-mrna.jpg",
      summary: "Devon Brooks ’27 (Biocraigistry) and Damon Brooks ’27 (Craigineering) keep appearing in separate campus labs on the same afternoon.",
      body: [
        "CHAGRIN FALLS, OH — University Communications issued a brief clarification this week after readers noticed the same face in both the room-temperature mRNA lab feature and the Pegasus-1 autonomous shuttle announcement.",
        "They are, in fact, twins: Devon Brooks ’27 leads wet-lab lipid formulation in Craig Hall, while his brother Damon Brooks ’27 writes obstacle-avoidance vision code in Robotics Bay B.",
        "Neither twin plans to change his haircut before Commencement, though Damon noted he is the only one who wears safety goggles on Tuesdays."
      ],
      relatedHref: "story.html?id=mrna-stabilizer",
      relatedLabel: "Read the mRNA Discovery"
    },
    {
      id: "dubai-solar-pavilion",
      date: "October 24, 2026",
      category: "Global Campuses",
      title: "Craig Dubai architecture cohort unveils passive-cooled brick pavilion",
      image: "assets/hero-global-campus.jpg",
      summary: "Designed by third-year Architecture and Allied Craigs students, the courtyard structure drops ambient temperatures by 11°F.",
      body: [
        "Working out of Craig University’s Dubai research center, fourteen architecture undergraduates completed a full-scale porous brick pavilion inspired by Chagrin Falls masonry and Gulf wind-tower geometry.",
        "The project will remain open to visiting scholars through the 2027 spring term before shipping in modular sections back to Ohio."
      ],
      relatedHref: "about.html#campuses",
      relatedLabel: "Explore Global Campuses"
    },
    {
      id: "lumbee-language-archive",
      date: "October 15, 2026",
      category: "Applied Knowledge",
      title: "Lumbee Language program launches open digital oral-history archive",
      image: "assets/commencement.jpeg",
      summary: "Students in Linguistics and the College of Applied Knowledge digitized 140 hours of regional recordings and grammatical field notes.",
      body: [
        "In partnership with visiting elders and Linguistics faculty, Craig’s Lumbee Language initiative published an open-access audio and lexical archive hosted by Founders Library.",
        "The collection pairs high-resolution transcripts with student-built pronunciation tools for introductory coursework."
      ],
      relatedHref: "major.html?m=Lumbee%20Language",
      relatedLabel: "View Lumbee Language Major"
    },
    {
      id: "wumboscale-palo-alto",
      date: "October 4, 2026",
      category: "Entrepreneurship",
      title: "Palo Alto Venture Lab startup “WumboScale” raises seed round, pivots to butter knives",
      image: "assets/hero-student-library.jpg",
      summary: "Three Craigtrepreneurship seniors pivoted from distributed AI infrastructure to ergonomic campus cutlery in under 48 hours.",
      body: [
        "After demoing an AI workflow tool at Craig’s Palo Alto Innovation Hub, founders Samira Patel ’27 and Leo Grant ’27 realized their real passion lay in dull, dependable dining-hall hardware.",
        "Investors praised the team’s 'refreshing honesty' and 'total lack of buzzwords.'"
      ],
      relatedHref: "major.html?m=Craigtrepreneurship",
      relatedLabel: "Explore Craigtrepreneurship"
    },
    {
      id: "yellow-journalism-award",
      date: "September 22, 2026",
      category: "Journalism",
      title: "Yellow Journalism majors sweep regional award for “Most Sensational Lede”",
      image: "assets/pegasus-book.jpg",
      summary: "The student paper’s headline—‘Library Pretzels Possibly Connected to Ancient Mule Conspiracy’—earned unanimous praise from judges.",
      body: [
        "Students in JRN 150: The Sensational Lede took home top honors at the Midwest Collegiate Press Awards for turning a routine dining-services menu change into a three-part investigative series.",
        "Asked whether any claims in the piece were verified, editor-in-chief Nora Vance replied, 'We verified that the pretzels were warm.'"
      ],
      relatedHref: "major.html?m=Yellow%20Journalism",
      relatedLabel: "Explore Yellow Journalism"
    }
  ],

  weekEvents: [
    { day: "Sun", title: "Pegasus Plaza Acoustic Hour", time: "2:00 PM · Main Quad", href: "campus.html#map" },
    { day: "Mon", title: "Bobology Colloquium: Why Bob?", time: "11:00 AM · Craig Hall 204", href: "major.html?m=Bobology" },
    { day: "Tue", title: "Open Screaming (Weather Permitting)", time: "3:30 PM · South Lawn", href: "major.html?m=Screaming" },
    { day: "Wed", title: "Pegasus-1 Autonomous Demo", time: "1:00 PM · Robotics Bay B", href: "story.html?id=pegasus-1-autonomy" },
    { day: "Thu", title: "mRNA & Biocraigistry Symposium", time: "4:15 PM · Science Hall", href: "story.html?id=mrna-stabilizer" },
    { day: "Fri", title: "Salamander Odds & Ethics Seminar", time: "12:00 PM · Applied Lab", href: "major.html?m=Salamander%20Gambling" },
    { day: "Sat", title: "Pegasi D-III Home Invitational", time: "1:00 PM · Pegasus Field", href: "about.html#athletics" }
  ],

  bobologyDeepDive: {
    title: "What is Bobology?",
    subtitle: "Craig’s Flagship Discipline Since 1978",
    overview: "Bobology is the systematic study of Bob-adjacent phenomena—how complex human organizations, everyday decisions, and mildly improbable ideas hold together under pressure. Originally founded as a two-credit seminar in 1978, Bobology has grown into Craig University’s largest undergraduate major and a funded Ph.D. track.",
    outcomes: "94% of Bobology graduates report being employed or enrolled in graduate study within six months—primarily in consulting, product management, and roles that require confidently explaining what Bobology is during job interviews.",
    curriculum: [
      { code: "BOB 101", title: "Foundations of Bob", desc: "Historical survey of Bob thought from 1874 to the present, including the Chagrin Falls Manifesto." },
      { code: "BOB 204", title: "Comparative Bobness", desc: "Quantitative and qualitative methods for measuring how Bob a given system actually is." },
      { code: "BOB 340", title: "AI-Assisted Bobology", desc: "Using language models to summarize 40-page strategy decks without losing the plot." },
      { code: "BOB 490", title: "Senior Capstone: The Bob Thesis", desc: "Independent research defended before a panel of three faculty members and one skeptical alumnus." }
    ]
  },

  colleges: [
    {
      id: "applied-knowledge",
      n: "College of Applied Knowledge",
      dean: "Dr. Barnaby Vance, Ph.D.",
      desc: "Craig’s signature interdisciplinary college, home to Bobology, Wumbology, and experimental inquiry.",
      m: [
        "Bobology", "Volpenomics", "Spirnakcology", "Wumbology",
        "Lumbee Language", "Toe Studies", "Salamander Gambling",
        "Butter Knives", "Banana Sciences", "Static Electricity", "Screaming"
      ],
      x: ["Pinkie Toes", "Applied Shouting"]
    },
    {
      id: "craigineering",
      n: "College of Craigineering and Applied Craigence",
      dean: "Prof. Elena Rostova, M.S.",
      desc: "Home of the Pegasus-1 autonomous rover, room-temperature mRNA research, and quantitative Craig disciplines.",
      m: [
        "Craigulus and Abstract Math", "Chemicraig Engineering", "Physicraig Therapy",
        "Politicraig Science", "Biocraigistry", "Thermocraignamics",
        "Craigputer Science", "Craigoeconomics", "Craigeology"
      ],
      x: ["Autonomous Robotics", "Thermodynamic Philosophy"]
    },
    {
      id: "arts-sciences",
      n: "College of Arts, Sciences, and Miscellany",
      dean: "Dr. Julian Thorne, D.Phil.",
      desc: "Sixteen traditional and delightfully non-traditional departments spanning the humanities, sciences, and folklore.",
      m: [
        "Astrohlogy", "Philosophy", "Mythology", "Folklore", "Medieval Studies",
        "Linguistics", "Theatre Arts", "Mathematics", "Psychology", "Physics",
        "Biology", "Chemistry", "Economics", "English", "History", "Spanish",
        "French", "Japanese", "Asian Studies", "Human Physiology", "Marine Biology",
        "Religious Studies"
      ],
      x: ["Latin", "Scandinavian Studies", "Southeast Asian Studies", "Judaic Studies"]
    },
    {
      id: "architecture",
      n: "School of Architecture and Allied Craigs",
      dean: "Prof. Marcus Sterling, M.Arch.",
      desc: "Studio-first training in spatial design, digital arts, ceramics, and critical anime analysis.",
      m: [
        "Architecture", "Art", "Art History", "Ceramics",
        "Digital Arts", "Fibers", "Anime Analysis", "Wii Artist"
      ],
      x: ["Interior Architecture", "Landscape Architecture", "Planning, Public Policy and Management"]
    },
    {
      id: "education",
      n: "College of Education and Sarah Studies",
      dean: "Dr. Sarah Jenkins-Craig, Ed.D.",
      desc: "Preparing educators, speech-language specialists, and scholars of the ongoing Sarah Studies initiative.",
      m: [
        "Sarah Studies", "Communication Disorders and Sciences",
        "Special Education", "Remedial Craigucation"
      ],
      x: ["Educational Mathematics"]
    },
    {
      id: "journalism",
      n: "School of Journalism and Craigmunication",
      dean: "Dean Arthur Pendelton",
      desc: "Training bold storytellers, public relations strategists, and unapologetically sensational headline writers.",
      m: [
        "Journalism", "Yellow Journalism", "Craigmunications",
        "Public Relations", "Advertising Craigsmanship"
      ],
      x: ["Headline Exaggeration"]
    },
    {
      id: "business",
      n: "College of Business and Crayfinance",
      dean: "Dr. Evelyn Brooks, Ph.D.",
      desc: "Ranked among the nation’s best for startup creation, AI ventures, and Palo Alto pitch decking.",
      m: [
        "Accounting", "Business Administration",
        "Craigtrepreneurship", "Supply Chain Craigistics"
      ],
      x: ["MBA Track", "Palo Alto Venture Lab"]
    }
  ],

  blurbs: {
    "Bobology": "Our flagship program. Ranked No. 1 internally and No. 7 globally by recruiters.",
    "Sarah Studies": "Interdisciplinary, peer-reviewed, and ongoing.",
    "Lumbee Language": "Dedicated to linguistic heritage, syntax, and community field research.",
    "Wumbology": "The rigorous, accredited study of wumbo (I wumbo, you wumbo).",
    "Static Electricity": "A shocking commitment to excellence in wool-sock friction.",
    "Screaming": "Offered Tuesdays on the South Lawn, weather permitting.",
    "Salamander Gambling": "The stakes are low. So are the salamanders.",
    "Butter Knives": "Dull, dependable, and surprisingly versatile.",
    "Yellow Journalism": "A strong lede and an even stronger, unverified headline are required.",
    "Anime Analysis": "Subtitles required. Filler arcs are graded on a curve.",
    "Wii Artist": "Wrist straps are mandatory for all studio sessions.",
    "Craigulus and Abstract Math": "Limits, derivatives, and Craig.",
    "Biocraigistry": "Home of Craig’s 2026 room-temperature mRNA stabilization breakthrough.",
    "Craigputer Science": "AI, distributed systems, and the team behind CraigGPT.",
    "Toe Studies": "Prerequisite: Pinkie Toes (C or better).",
    "Banana Sciences": "Peeling back the layers of tropical botany and potassium economics.",
    "Craigtrepreneurship": "Direct pipeline to our Palo Alto satellite incubator."
  },

  graduatePrograms: [
    { title: "Master of Business Administration (MBA)", school: "College of Business and Crayfinance", format: "Chagrin Falls · Palo Alto · Dubai" },
    { title: "M.S. in Graduate Nursing", school: "School of Professional Studies", format: "Full-time · Clinical Track" },
    { title: "M.Ed. in Educational Mathematics", school: "College of Education and Sarah Studies", format: "Evening & Hybrid" },
    { title: "Ph.D. in Applied Bobology", school: "The Graduate School", format: "5-Year Funded Fellowship" }
  ],

  tuition: {
    academicYear: "2026–2027",
    items: [
      { label: "Undergraduate Tuition", amount: 37576 },
      { label: "Student Services Fee", amount: 2360 },
      { label: "Health Services Fee", amount: 930 },
      { label: "Residence Hall (Room)", amount: 8366 },
      { label: "Dining Plan (Board)", amount: 5264 }
    ],
    healthInsurance: 2168,
    comprehensiveRange: "$57,950 – $62,950"
  },

  campuses: [
    {
      name: "Chagrin Falls Main Campus",
      location: "Chagrin Falls, Ohio",
      size: "145-acre suburban campus",
      desc: "Founded in 1874, our flagship brick-and-ivy campus houses 16 Arts & Sciences departments, Old Main, Pegasus Field, and Robotics Bay B."
    },
    {
      name: "Craig Palo Alto",
      location: "Palo Alto, California",
      size: "Silicon Valley Innovation Hub",
      desc: "Home to our Craigtrepreneurship incubator, AI research partnerships, and J-Term venture studio."
    },
    {
      name: "Craig Dubai",
      location: "Dubai, UAE",
      size: "International Research Center",
      desc: "Our Middle East hub connecting global finance, sustainable architecture, and cross-cultural engineering cohorts."
    }
  ],

  rankings: [
    { rank: "#1", source: "Department of Bobology", detail: "Top Bobology program in the world for nine consecutive years." },
    { rank: "#14", source: "U.S. University Guide", detail: "Recognized among private research institutions we have personally heard of." },
    { rank: "#18", source: "Global Innovation Index", detail: "Cited for high output in art, autonomous campus shuttles, and unexplained gifts." },
    { rank: "94%", source: "Bobology Career Outcomes", detail: "Graduates employed or in graduate study within six months of commencement." }
  ],

  traditions: [
    { title: "The Pegasus Book", desc: "Every incoming first-year receives a leather-bound guide to Craig’s 40 official traditions, from midnight waffles to quad screaming." },
    { title: "Rubbing the Bronze Wing", desc: "Students tap the left wing of the Pegasus Plaza statue before Craigulus exams for good fortune." },
    { title: "The Eleven & a Mule March", desc: "Annual Founders’ Day procession honoring Martin Cassius Craig’s original 1874 enrollment of eleven students and one very patient mule." },
    { title: "Pegasus Field Rush", desc: "Fans celebrate every Pegasi home victory—and most ties—by singing the alma mater in three-part disharmony." }
  ],

  mapLocations: [
    {
      id: "old-main",
      num: 1,
      name: "Old Main (1874)",
      category: "Historic",
      px: 50, py: 22,
      image: "assets/campus-quad.jpg",
      hours: "Mon–Fri, 8:00 AM – 6:00 PM",
      desc: "Craig’s original brick clocktower hall, housing the Office of the President, Admission Welcome Center, and the 1874 Mule Memorial."
    },
    {
      id: "craig-hall",
      num: 2,
      name: "Craig Hall (Dept. of Bobology)",
      category: "Academics",
      px: 76, py: 24,
      image: "assets/lab-mrna.jpg",
      hours: "Daily, 7:00 AM – 10:00 PM",
      desc: "Headquarters of the College of Applied Knowledge, featuring the Bobology Colloquium Room, Biocraigistry mRNA Wet Lab, and Butter Knife Studio."
    },
    {
      id: "pegasus-plaza",
      num: 3,
      name: "Pegasus Plaza & Bronze Statue",
      category: "Traditions",
      px: 50, py: 48,
      image: "assets/hero-pegasus.jpg",
      hours: "Open 24 Hours",
      desc: "The geographic heart of campus. Students rub the statue’s left wing before Craigulus midterms for a guaranteed B-minus or higher."
    },
    {
      id: "founders-library",
      num: 4,
      name: "Founders Library",
      category: "Academics",
      px: 23, py: 48,
      image: "assets/hero-student-library.jpg",
      hours: "Mon–Sun, 7:30 AM – 2:00 AM",
      desc: "Four floors of quiet study carrels, rare Bobology manuscripts, and the 24-hour CraigGPT Reference Desk."
    },
    {
      id: "robotics-bay",
      num: 5,
      name: "Robotics Bay B (Pegasus-1)",
      category: "Research",
      px: 77, py: 49,
      image: "assets/hero-bro-car.jpg",
      hours: "Mon–Fri, 9:00 AM – 5:00 PM",
      desc: "Home of Craig’s autonomous quad shuttle Pegasus-1 and the Craigputer Science AI Lab. Test drives run Wednesdays at 1:00 PM."
    },
    {
      id: "south-lawn",
      num: 6,
      name: "South Lawn (Screaming Zone)",
      category: "Traditions",
      px: 30, py: 74,
      image: "assets/campus-quad.jpg",
      hours: "Tuesdays 3:30 PM (Weather Permitting)",
      desc: "Open-air amphitheater lawn used for autumn intramurals, Commencement, and accredited Screaming practicums."
    },
    {
      id: "pegasus-field",
      num: 7,
      name: "Pegasus Field & Fieldhouse",
      category: "Athletics",
      px: 73, py: 75,
      image: "assets/athletics-field.jpg",
      hours: "Daily, 6:00 AM – 11:00 PM",
      desc: "Home to 17 Division III Pegasi varsity teams, turf stadium, and the indoor Salamander Probability Track."
    },
    {
      id: "global-center",
      num: 8,
      name: "Global Innovation Center",
      category: "Research",
      px: 22, py: 23,
      image: "assets/hero-global-campus.jpg",
      hours: "Mon–Fri, 8:30 AM – 7:00 PM",
      desc: "Coordinates semester exchanges and venture cohorts between Chagrin Falls, Palo Alto, and Dubai."
    }
  ],

  directory: [
    { name: "Robert L. Craig", title: "President of the University", dept: "Office of the President", office: "Old Main 101", ext: "x1874" },
    { name: "Dr. Barnaby Vance", title: "Dean, College of Applied Knowledge", dept: "Bobology", office: "Craig Hall 200", ext: "x2040" },
    { name: "Prof. Maya Lin-Vance", title: "Lead Investigator, mRNA Stabilization", dept: "Biocraigistry", office: "Craig Hall B12", ext: "x2210" },
    { name: "Prof. Elena Rostova", title: "Director, Pegasus-1 Autonomy Lab", dept: "Craigineering", office: "Robotics Bay B", ext: "x3110" },
    { name: "Dr. Sarah Jenkins-Craig", title: "Chair, Sarah Studies", dept: "Education", office: "Founders Hall 112", ext: "x4022" },
    { name: "Office of Admission", title: "Undergraduate & Graduate Recruitment", dept: "Enrollment Management", office: "Old Main Welcome Center", ext: "x1000" },
    { name: "Pegasus Athletics", title: "17 Division III Varsity Programs", dept: "Athletics", office: "Pegasus Fieldhouse", ext: "x5050" }
  ]
};
