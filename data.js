/**
 * Craig University — Central Content & Configuration Store
 * Edit this file to update any copy, majors, stories, map pins, or Common App options.
 */
window.CRAIG = {
  site: {
    name: "Craig University",
    shortName: "Craig",
    motto: "We will learn from ourselves, others, and anything possible to achieve success in life.",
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
    { label: "Current Students", href: "student-life.html" },
    { label: "Faculty & Staff", href: "campus.html#directory" },
    { label: "Parents & Families", href: "parents.html" },
    { label: "International Students", href: "about.html#campuses" },
    { label: "Alumni", href: "alumni.html" },
    { label: "Visitors & Media", href: "visit.html" }
  ],

  stats: [
    { value: "1874", label: "Founded" },
    { value: "4,312", label: "Students" },
    { value: "", label: "Majors", dynamicMajors: true },
    { value: "145", label: "Acres (OH)" },
    { value: "3", label: "Global Campuses" },
    { value: "120k", label: "Alumni" }
  ],

  heroSlides: [
    {
      label: "Bobology",
      image: "assets/hero-main-quad.jpg",
      alt: "Old Main brick clocktower seen from Pegasus Plaza across the Main Quad",
      kicker: "Academics · Ranked No. 1 Internally",
      title: "What is Bobology, and why does Craig keep defending it?",
      summary: "Inside Craig’s flagship interdisciplinary major: uniting systems thinking, unshakeable confidence, and practical problem-solving since 1978.",
      href: "major.html?m=Bobology",
      cta: "Explore Bobology Major"
    },
    {
      label: "AI & Autonomy",
      image: "assets/hero-pegasus-1.jpg",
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
      image: "assets/news-water-lab-2026-12.jpg",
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
      image: "assets/news-makerspace-2026-12.jpg",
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
      image: "assets/news-first-gen-2026-12.jpg",
      imageAlt: "Craig students and alumni sharing a welcome dinner in a campus hall",
      summary: "Seniors and alumni sit beside new students to swap practical advice about office hours, internships, and the first week of college.",
      body: [
        "At the first First-Gen Welcome Dinner, seniors and alumni sat beside new students to swap practical advice about office hours, internships, and the first confusing week of college. The gathering was organized by the First-Generation Student Network.",
        "Senior Maya Alvarez said the most useful part was hearing honest stories about changing majors and asking for help. The group plans to make the dinner an annual part of the December advising season."
      ],
      relatedHref: "campus.html#directory",
      relatedLabel: "Find Student Support"
    },
    {
      id: "observatory-reopens",
      date: "December 4, 2026",
      category: "Campus & Culture",
      title: "Observatory reopens with a season of public stargazing",
      image: "assets/news-night-sky-2026-12.jpg",
      imageAlt: "A Craig student adjusts a telescope on the rooftop observatory at blue hour",
      summary: "After a summer of repairs, the astronomy club is opening the rooftop observatory for free Friday-night viewings.",
      body: [
        "After a summer of repairs, the rooftop observatory is open again. The astronomy club will host free Friday-night viewings through December, with a rotating program of moon, planet, and deep-sky observations.",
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
      image: "assets/news-clinic-2026-12.jpg",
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
      image: "assets/news-archive-scan.jpg",
      imageAlt: "Craig archivist Ellis Carter examining labeled oral-history boxes in Founders Library",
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
      title: "Craig’s Bobology department retains its internal top ranking",
      image: "assets/hero-student-library.jpg",
      imageAlt: "Craig student reading in the stone-and-ivy Founders Library",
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
      imageAlt: "Devon Brooks examining a sample beside a salamander terrarium in the Craig Hall wet lab",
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
      imageAlt: "Craigputer Science students reviewing a campus AI model in an innovation studio",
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
      image: "assets/hero-pegasus-1.jpg",
      imageAlt: "Damon Brooks and Elena Rostova beside autonomous shuttle Pegasus-1 in Robotics Bay B",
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
      imageAlt: "Brick-and-glass Global Innovation Center lobby with an exchange map",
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
      imageAlt: "Pegasi athletes and Jordan Vance on the west sideline of Pegasus Field",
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
      imageAlt: "Identical twins Devon and Damon Brooks comparing lab notes between Craig Hall and Robotics Bay B",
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
      image: "assets/news-dubai-pavilion.jpg",
      imageAlt: "Craig architecture students standing in the shaded passive-cooled pavilion in Dubai",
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
      title: "Lumbee Language program launches respectful digital oral-history archive",
      image: "assets/news-lumbee-archive.jpg",
      imageAlt: "Language students and an archivist examining labeled oral-history recordings at a library table",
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
      image: "assets/news-palo-alto-demo.jpg",
      imageAlt: "Samira Patel and Leo Grant presenting a one-slide prototype at Craig's Palo Alto Venture Lab demo day",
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
      imageAlt: "Marked-up Pegasus Book of Traditions beside a student newspaper draft",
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
    { day: "Sun", date: "Dec 13", title: "Pegasus Plaza Acoustic Hour", time: "2:00 PM · Main Quad", href: "campus.html#map" },
    { day: "Mon", date: "Dec 14", title: "Bobology Colloquium: Why Bob?", time: "11:00 AM · Craig Hall 204", href: "major.html?m=Bobology" },
    { day: "Tue", date: "Dec 15", title: "Open Screaming (Weather Permitting)", time: "3:30 PM · South Lawn", href: "major.html?m=Screaming" },
    { day: "Wed", date: "Dec 16", title: "Pegasus-1 Autonomous Demo", time: "1:00 PM · Robotics Bay B", href: "story.html?id=pegasus-1-autonomy" },
    { day: "Thu", date: "Dec 17", title: "mRNA & Biocraigistry Symposium", time: "4:15 PM · Science Hall", href: "story.html?id=mrna-stabilizer" },
    { day: "Fri", date: "Dec 18", title: "Salamander Odds & Ethics Seminar", time: "12:00 PM · Applied Lab", href: "major.html?m=Salamander%20Gambling" },
    { day: "Sat", date: "Dec 19", title: "Pegasi D-III Home Invitational", time: "1:00 PM · Pegasus Field", href: "about.html#athletics" }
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
      n: "College of Business and Craig Finance",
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
    "Bobology": "Our flagship program. Ranked No. 1 internally and No. 1 in the world by the Global Bobology Index.",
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
    { title: "Master of Business Administration (MBA)", school: "College of Business and Craig Finance", format: "Chagrin Falls · Palo Alto · Dubai" },
    { title: "M.S. in Graduate Nursing", school: "School of Professional Studies", format: "Full-time · Clinical Track" },
    { title: "M.Ed. in Educational Mathematics", school: "College of Education and Sarah Studies", format: "Evening & Hybrid" },
    { title: "Ph.D. in Applied Bobology", school: "The Graduate School", format: "5-Year Funded Fellowship" }
  ],

  profiles: {
    "Banana Sciences": { tagline: "A disciplined study of ripeness, transport, and potassium logistics.", courses: [{code:"BAN 101",title:"Banana Systems",desc:"Cultivars, bunch geometry, and why one bruised fruit changes a shipment."},{code:"BAN 214",title:"Ripeness Grading",desc:"A rotation in which students grade fruit and their own confidence."},{code:"BAN 330",title:"Potassium Logistics",desc:"Cold-chain planning for a product that resists being stacked."},{code:"BAN 490",title:"Bunch Capstone",desc:"A documented solution to a real bunch problem."}], experience:"Summer internship with Dole: students rotate through potassium logistics and ripeness grading before presenting a bunch-of-bananas capstone.", alumnus:"Marvin Peel ’02, Produce Operations Director", quote:"The bananas were ready before I was.", outcomes:"Produce logistics, food science, procurement, and careful grocery-store conversations.", fact:"The department’s ripeness scale has eleven categories and one appeal form.", faculty:"Prof. Priya Nair: ‘Good science begins when you stop calling every yellow thing ready.’", gotcha:"Students must be comfortable carrying a clipboard and never squeezing the sample." },
    "Bobology": { tagline:"The systematic study of Bob-adjacent decisions.", courses:[{code:"BOB 101",title:"Foundations of Bob",desc:"A history of Bob thought from 1874 to the present."},{code:"BOB 204",title:"Comparative Bobness",desc:"Methods for measuring how Bob a system actually is."},{code:"BOB 340",title:"Bob in the Wild",desc:"Field notes from organizations that contain at least one Bob."},{code:"BOB 490",title:"Bob Thesis Defense",desc:"A defense before faculty, an alumnus panel, and three people named Bob."}], experience:"Bob Practicum: students shadow a media-executive lookalike partner, with partner names stored in the Bobology partner field for easy substitution.", partners:["B. Iger-style executive partner (satirical lookalike; no endorsement)","Craig Media Cooperative"], alumnus:"Bob Bobson ’91, Director of Being Asked to Circle Back", quote:"I knew it was Bobology when the meeting had no agenda but did have a framework.", outcomes:"Consulting, product management, operations, and explaining the major at interviews.", fact:"The alumni panel has four members named Bob and one named Robert who objects to nicknames.", faculty:"Dr. Barnaby Vance: ‘Bobology is not about one Bob. It is about the conditions under which Bob becomes inevitable.’", gotcha:"The senior defense requires a bibliography and a confident answer to ‘Which Bob?’" },
    "Salamander Gambling": {tagline:"Probability, habitat ethics, and extremely low stakes.",courses:[{code:"SAL 101",title:"Odds in Small Habitats",desc:"Probability models that do not disturb the terrarium."},{code:"SAL 220",title:"Ethics of Wagering",desc:"Why the salamander is never the bettor."},{code:"SAL 315",title:"Amphibian Data",desc:"Field records, weather, and a strict no-dice policy."},{code:"SAL 490",title:"Terrarium Audit",desc:"A capstone conducted with three independent observers."}],experience:"Field practicum at the Applied Lab, where students predict feeding times and receive no money.",alumnus:"Lena Moss ’18, Habitat Risk Analyst",quote:"The model was right. The salamander was elsewhere.",outcomes:"Ecology, risk analysis, environmental education, and responsible game design.",fact:"The department’s largest wager is a library parking space.",faculty:"Prof. Elena Park: ‘The first rule is that the animal does not know the odds.’",gotcha:"No cash, live animals, or implied guarantees are permitted."},
    "Butter Knives": {tagline:"Material culture for tools that have never won a fight.",courses:[{code:"BUT 101",title:"Dull Edge History",desc:"A global history of the dependable utensil."},{code:"BUT 205",title:"Tabletop Ergonomics",desc:"Grip, balance, and the limits of spreading."},{code:"BUT 318",title:"Repair and Maintenance",desc:"Polishing without making claims about sharpness."},{code:"BUT 490",title:"Senior Spread",desc:"An applied studio project evaluated for restraint."}],experience:"Practicum with Craig Dining Services, redesigning the utensil drawer so every knife points the same way.",alumnus:"Della Steel ’11, Hospitality Procurement Manager",quote:"It is a butter knife. We respected that.",outcomes:"Product design, hospitality, procurement, and museum interpretation.",fact:"The studio’s insurance policy excludes knife throwing.",faculty:"Prof. Marcus Sterling: ‘Usefulness is not the same as drama.’",gotcha:"Students may not call a butter knife tactical."},
    "Static Electricity": {tagline:"A shocking commitment to wool-sock friction.",courses:[{code:"STA 101",title:"Charge and Conduct",desc:"Electrons, friction, and practical sweater etiquette."},{code:"STA 208",title:"Carpet Methodology",desc:"Reproducible walking protocols."},{code:"STA 331",title:"Static in the Arts",desc:"Lighting, cling, and controlled discomfort."},{code:"STA 490",title:"Discharge Project",desc:"A safe demonstration with a written risk assessment."}],experience:"Grant practicum in the Craig Hall carpet corridor; partners receive data and a lint roller.",alumnus:"Tess Spark ’14, Materials Safety Consultant",quote:"The grant was approved after the reviewers stood up very carefully.",outcomes:"Materials labs, safety, electronics, and museum demonstrations.",fact:"The department owns the campus record for a balloon remaining on a wall.",faculty:"Prof. Elena Rostova: ‘Charge is not a personality.’",gotcha:"Synthetic fleece is permitted only with prior approval."},
    "Screaming": {tagline:"Vocal technique, acoustics, and knowing when to stop.",courses:[{code:"SCR 101",title:"Foundations of Projection",desc:"Breath, posture, and a signed noise permit."},{code:"SCR 212",title:"Acoustic Environments",desc:"South Lawn, stairwell, and library-adjacent comparisons."},{code:"SCR 330",title:"Collective Yell",desc:"Group timing without interpretive chaos."},{code:"SCR 490",title:"Quiet Reflection",desc:"A final paper submitted without shouting."}],experience:"Tuesday practicum on South Lawn with the campus noise officer and weather permitting.",alumnus:"Rae Loudon ’08, Emergency Communications Trainer",quote:"The best scream has a beginning, middle, and exit plan.",outcomes:"Performance, coaching, public speaking, and noise compliance.",fact:"The Tuesday section received its first noise permit after a four-page appeal.",faculty:"Prof. Malik Reed: ‘Volume is a variable, not an argument.’",gotcha:"Students must pass a listening assessment."},
    "Wumbology": {tagline:"The rigorous study of wumbo and its applications.",courses:[{code:"WUM 101",title:"Wumbo Principles",desc:"Definitions, counterexamples, and a careful reading of ‘I wumbo.’"},{code:"WUM 204",title:"Applied Wumbo",desc:"Scaling ordinary systems past their stated size."},{code:"WUM 318",title:"Colloquium Methods",desc:"How to present a claim without saying wumbo fourteen times."},{code:"WUM 490",title:"The Wumbo Thesis",desc:"A defensible contribution to a field still being named."}],experience:"Wumbology colloquium with an invited industrial wumbologist and a strict three-slide limit.",alumnus:"Wendy Wum ’05, Systems Expansion Lead",quote:"The work got bigger. The memo did not.",outcomes:"Systems work, teaching, design research, and politely enlarging scope.",fact:"The department’s seminar room has exactly one door, by design.",faculty:"Dr. Julian Thorne: ‘Wumbo is a method before it is a word.’",gotcha:"Students must distinguish scale from enthusiasm."},
    "Toe Studies": {tagline:"An interdisciplinary inquiry into the smallest reliable unit of the foot.",courses:[{code:"TOE 101",title:"Toe Systems",desc:"Anatomy, naming, and reasonable footwear."},{code:"TOE 215",title:"Gait and Society",desc:"How shoes change a person’s public obligations."},{code:"TOE 340",title:"Digital Footnotes",desc:"A seminar in annotation and sock evidence."},{code:"TOE 490",title:"Capstone: The Fifth",desc:"A thesis that identifies a useful distinction."}],experience:"Clinic observation rotation with podiatry educators; no touching without consent.",alumnus:"Perry Digit ’16, Footwear Design Researcher",quote:"The little one mattered more than expected.",outcomes:"Health communication, footwear, accessibility, and research coordination.",fact:"Pinkie Toes is not a prerequisite despite repeated catalog rumors.",faculty:"Prof. Sarah Jenkins-Craig: ‘Specificity begins at the distal end.’",gotcha:"Closed-toe shoes and a serious attitude are required."},
    "Sarah Studies": {tagline:"A living field of inquiry, peer-reviewed and ongoing.",courses:[{code:"SAR 101",title:"Sarahs in Context",desc:"Methods for studying a named tradition without flattening it."},{code:"SAR 220",title:"Archive and Interview",desc:"Consent, transcription, and careful metadata."},{code:"SAR 331",title:"Comparative Sarah",desc:"A seminar in patterns, exceptions, and surnames."},{code:"SAR 490",title:"Ongoing Inquiry",desc:"A capstone that states what remains unknown."}],experience:"Field placement with the Sarah Studies Archive, where students label boxes and ask before recording.",alumnus:"Sarah Cole ’12, Public Historian",quote:"The footnote was the most Sarah part.",outcomes:"Archives, education, public history, and qualitative research.",fact:"The archive has three filing systems and one shared spreadsheet.",faculty:"Dr. Sarah Jenkins-Craig: ‘A name is a beginning, not a conclusion.’",gotcha:"Students must learn the difference between a cohort and a coincidence."},
    "Yellow Journalism": {tagline:"A strong lede and an even stronger correction policy.",courses:[{code:"JRN 150",title:"The Sensational Lede",desc:"Making a routine menu change sound consequential."},{code:"JRN 230",title:"Verification Under Pressure",desc:"Checking the thing before printing the thing."},{code:"JRN 315",title:"Correction Design",desc:"How to make page two do honest work."},{code:"JRN 490",title:"Front Page Defense",desc:"An edited package with sources and a correction box."}],experience:"Student-paper newsroom rotation with a mandatory correction-of-the-month meeting.",alumnus:"Nora Vance ’26, Editor of a Paper That Reads the Fine Print",quote:"The headline was exciting. The correction was better.",outcomes:"Reporting, editing, communications, and legally cautious headline writing.",fact:"The award-winning pretzel conspiracy began with a warm pretzel.",faculty:"Dean Arthur Pendelton: ‘A lede can be yellow and still be accurate.’",gotcha:"Every sensational claim needs a source or a visible correction."},
    "Anime Analysis": {tagline:"Subtitles required; filler arcs graded on a curve.",courses:[{code:"ANI 101",title:"Frame and Sequence",desc:"Visual grammar, pacing, and opening credits."},{code:"ANI 220",title:"Filler Arc Economics",desc:"Narrative time spent and what it buys."},{code:"ANI 330",title:"Dub, Sub, Context",desc:"Translation choices without shouting online."},{code:"ANI 490",title:"Long-Form Analysis",desc:"A sustained argument with episode citations."}],experience:"Field trip to a regional animation archive; students bring notebooks, not cosplay swords.",alumnus:"Keiko Moss ’09, Localization Editor",quote:"The arc was long because the question was difficult.",outcomes:"Media criticism, localization, archives, and cultural programming.",fact:"The department’s longest final paper has a table of contents.",faculty:"Prof. Avery Chen: ‘Attention is a method.’",gotcha:"Students must watch the assigned episode before discussing it."},
    "Wii Artist": {tagline:"Motion, composition, and responsible wrist straps.",courses:[{code:"WII 101",title:"Gesture as Medium",desc:"Controllers, bodies, and spatial composition."},{code:"WII 212",title:"Interactive Installation",desc:"Making a room respond without making it unsafe."},{code:"WII 335",title:"Latency and Meaning",desc:"Aesthetic consequences of a three-second delay."},{code:"WII 490",title:"Exhibit Practicum",desc:"A public installation with signed equipment checks."}],experience:"Wii Art exhibit practicum in the architecture studio; wrist straps required and replaced when frayed.",alumnus:"Avery Chen ’28, Interactive Exhibit Designer",quote:"The strap was part of the composition.",outcomes:"Interactive art, museums, game studies, and installation design.",fact:"The exhibit’s insurance rider is longer than the artist statement.",faculty:"Prof. Marcus Sterling: ‘Movement deserves a floor plan.’",gotcha:"No controllers leave the room without a checkout form."},
    "Craigputer Science": {tagline:"Computing systems, applied language models, and one advising scandal.",courses:[{code:"CPS 101",title:"Craig Computing",desc:"Algorithms, data structures, and local naming conventions."},{code:"CPS 240",title:"Systems in Snow",desc:"Reliable services during a Chagrin Falls winter."},{code:"CPS 412",title:"Applied Language Models",desc:"Training CraigGPT without trusting it blindly."},{code:"CPS 490",title:"Senior Build",desc:"A deployed project with a rollback plan."}],experience:"Internship with the CraigGPT advising team, where students review confident answers before students act on them.",alumnus:"Damon Brooks ’27, Autonomy Systems Engineer",quote:"The bug was confident and therefore easy to find.",outcomes:"Software, AI safety, autonomy, and technical program management.",fact:"CraigGPT once recommended a Tuesday class that had been canceled in 1931.",faculty:"Prof. Elena Rostova: ‘A model can be polite and still be wrong.’",gotcha:"Students must take the offline debugging lab."},
    "Biocraigistry": {tagline:"Biochemistry with a practical respect for salamander humidity.",courses:[{code:"BIO 101",title:"Molecules of Craig",desc:"Chemical foundations and a well-labeled freezer."},{code:"BIO 225",title:"Lipid Formulation",desc:"Carriers, membranes, and room-temperature decisions."},{code:"BIO 344",title:"RNA Stability",desc:"Methods from the Craig Hall basement wet lab."},{code:"BIO 490",title:"Independent Discovery",desc:"A reproducible project with a dry-ice budget."}],experience:"Wet-lab rotation with Prof. Maya Lin-Vance, including the salamander terrarium study footnote.",alumnus:"Devon Brooks ’27, Formulation Scientist",quote:"The footnote was not the finding, but it got us there.",outcomes:"Biotech, clinical research, laboratory management, and science communication.",fact:"The room-temperature stabilizer began with a humidity problem.",faculty:"Prof. Maya Lin-Vance: ‘Good records make accidents useful.’",gotcha:"Basement access requires notebook checks and closed-toe shoes."},
    "Craigtrepreneurship": {tagline:"Building ventures with fewer buzzwords and better receipts.",courses:[{code:"ENT 101",title:"Problem and Receipt",desc:"Customer discovery tied to an actual purchase."},{code:"ENT 220",title:"Pitch Deck Restraint",desc:"One slide, one claim, one supporting fact."},{code:"ENT 335",title:"Venture Operations",desc:"Inventory, payroll, and the cost of saying pivot."},{code:"ENT 490",title:"Demo Day",desc:"A public demo that survives one skeptical question."}],experience:"Palo Alto Venture Lab rotation with a required demo and a post-demo cleanup shift.",alumnus:"Samira Patel ’27, Founder of WumboScale",quote:"We pivoted because the butter knives were real.",outcomes:"Startups, product operations, innovation teams, and procurement.",fact:"The incubator has rejected three apps that only made pitch decks.",faculty:"Dr. Evelyn Brooks: ‘A venture is a promise with invoices.’",gotcha:"Students must show evidence that someone wants the thing."},
    "Craigulus and Abstract Math": {tagline:"Limits, derivatives, and the unusually calm mule.",courses:[{code:"CRA 101",title:"Foundations of Craigulus",desc:"Functions, proofs, and notation that fits on the page."},{code:"CRA 215",title:"Abstract Structures",desc:"Groups, rings, and a reasonable amount of chalk."},{code:"CRA 330",title:"Applied Limits",desc:"What approaches what, and when to stop."},{code:"CRA 490",title:"Proof Clinic",desc:"A senior argument with no hand-waving."}],experience:"Field trip to the Old Main clocktower to estimate height using only shadows and a respectful tape measure.",alumnus:"Milo Craig ’04, Quantitative Analyst",quote:"The limit existed. The meeting did not.",outcomes:"Analytics, research, teaching, software, and risk modeling.",fact:"The department’s mascot is an epsilon drawn in navy chalk.",faculty:"Prof. Julian Thorne: ‘Elegance is the shortest route to checking your work.’",gotcha:"Students must pass a proof-writing diagnostic."},
    "Mythology": {tagline:"Old stories, new footnotes, no actual monsters in the syllabus.",courses:[{code:"MYT 101",title:"Comparative Myths",desc:"Creation, hero, and return narratives across traditions."},{code:"MYT 220",title:"Myth in Institutions",desc:"How organizations borrow old stories for new memos."},{code:"MYT 335",title:"Mule and Pegasus",desc:"Craig’s local symbols in regional context."},{code:"MYT 490",title:"Mythography",desc:"A researched account with transparent sources."}],experience:"Archive practicum with Ellis Carter, comparing campus founding stories to their paperwork.",alumnus:"Iris Vale ’10, Museum Interpretation Curator",quote:"The oldest version had better filing practices.",outcomes:"Museums, education, publishing, cultural programming, and archives.",fact:"The Mule Memorial has three origin stories and one plaque.",faculty:"Prof. Elena Park: ‘A myth becomes useful when its limits are visible.’",gotcha:"Students must distinguish adaptation from evidence."},
    "Folklore": {tagline:"Tradition, transmission, and the reason everyone knows the same wrong fact.",courses:[{code:"FOL 101",title:"Folklore Methods",desc:"Collection, consent, and context."},{code:"FOL 204",title:"Campus Tradition",desc:"How rituals become calendars."},{code:"FOL 318",title:"Rumor and Record",desc:"Comparing what spread with what happened."},{code:"FOL 490",title:"Living Archive",desc:"A public project returned to its community."}],experience:"Field study of the Eleven & a Mule March with the Archives and Founders Day committee.",alumnus:"Mara Bell ’07, Community Historian",quote:"It was traditional by Tuesday.",outcomes:"Public history, libraries, museums, journalism, and community work.",fact:"The official list of traditions includes a tradition of revising the list.",faculty:"Ellis Carter: ‘Write down who told you, and when.’",gotcha:"Unattributed anecdotes do not count as field notes."},
    "Astrohlogy": {tagline:"Astronomy with a careful eye on the extra h.",courses:[{code:"AST 101",title:"Stars and Spelling",desc:"The sky, the calendar, and one persistent typo."},{code:"AST 214",title:"Observatory Practice",desc:"Telescope setup, cold fingers, and public programs."},{code:"AST 330",title:"Evidence and Prediction",desc:"Models, uncertainty, and responsible claims."},{code:"AST 490",title:"Night-Sky Project",desc:"A documented observation series."}],experience:"Observatory open-house rotation with astronomy club volunteers and a hot-drink budget.",alumnus:"June Hale ’13, Planetarium Producer",quote:"The extra h was not astronomical, but it was memorable.",outcomes:"Research, planetaria, data analysis, education, and science media.",fact:"The observatory’s December attendance record is mostly coats.",faculty:"Prof. Elena Park: ‘Look up, then check the source.’",gotcha:"Cloud cover is not an extension request."},
    "Remedial Craigucation": {tagline:"A patient route through the parts of Craig everyone assumes you know.",courses:[{code:"RCG 090",title:"Craig Foundations",desc:"Campus vocabulary and where the library actually is."},{code:"RCG 112",title:"Study Systems",desc:"Schedules, office hours, and a working pencil."},{code:"RCG 230",title:"Institutional Reading",desc:"Finding the important line in a long memo."},{code:"RCG 490",title:"Independent Readiness",desc:"A plan that survives a Tuesday."}],experience:"Practicum with first-generation peer mentors, including Maya Alvarez’s office-hour map.",alumnus:"Theo Moss ’19, Student Success Director",quote:"The remedial part was mostly learning where to ask.",outcomes:"Academic support, advising, education, and program coordination.",fact:"The course has helped students find three offices they had already visited.",faculty:"Maya Alvarez: ‘Asking early is an advanced skill.’",gotcha:"No one is permitted to call the course easy."},
    "Marine Biology": {tagline:"A serious coastal science program several hours from the nearest coast.",courses:[{code:"MAR 101",title:"Marine Systems",desc:"Ocean ecology using data, models, and borrowed tanks."},{code:"MAR 215",title:"Freshwater Connections",desc:"Why the Cuyahoga belongs in the conversation."},{code:"MAR 330",title:"Field Methods",desc:"Sampling plans that account for weather."},{code:"MAR 490",title:"Aquatic Capstone",desc:"A defensible study with a clear habitat boundary."}],experience:"Cuyahoga cleanup follow-up with the water lab, where students document freshwater health without pretending it is oceanography.",alumnus:"Noah Reed ’06, Watershed Scientist",quote:"The lake was not nearby, but the methods traveled well.",outcomes:"Watershed science, conservation, aquariums, policy, and education.",fact:"The program’s largest tank is technically a very clean stock pot.",faculty:"Prof. Maya Lin-Vance: ‘Good aquatic science starts with the water you have.’",gotcha:"Students must be willing to work in rain and label every sample."}
  },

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
    personalEstimate: 6322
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
      imageAlt: "Brick campus walk and mature trees near Craig University’s central quad",
      hours: "Mon–Fri, 8:00 AM – 6:00 PM",
      desc: "Craig’s original brick clocktower hall, housing the Office of the President, Admission Welcome Center, and the 1874 Mule Memorial."
    },
    {
      id: "craig-hall",
      num: 2,
      name: "Craig Hall (Dept. of Bobology)",
      category: "Academics",
      px: 68, py: 28,
      image: "assets/lab-mrna.jpg",
      imageAlt: "Students working in the Craig Hall biocraigistry wet lab",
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
      imageAlt: "Bronze Pegasus statue on the brick plaza",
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
      imageAlt: "Students studying in Founders Library",
      hours: "Mon–Sun, 7:30 AM – 2:00 AM",
      desc: "Four floors of quiet study carrels, rare Bobology manuscripts, and the 24-hour CraigGPT Reference Desk."
    },
    {
      id: "robotics-bay",
      num: 5,
      name: "Robotics Bay B (Pegasus-1)",
      category: "Research",
      px: 73, py: 49,
      image: "assets/hero-pegasus-1.jpg",
      imageAlt: "Pegasus-1 autonomous shuttle in Robotics Bay B",
      hours: "Mon–Fri, 9:00 AM – 5:00 PM",
      desc: "Home of Craig’s autonomous quad shuttle Pegasus-1 and the Craigputer Science AI Lab. Test drives run Wednesdays at 1:00 PM."
    },
    {
      id: "south-lawn",
      num: 6,
      name: "South Lawn (Screaming Zone)",
      category: "Traditions",
      px: 24, py: 75,
      image: "assets/campus-quad.jpg",
      imageAlt: "Tree-lined campus lawn and brick walk near South Lawn",
      hours: "Tuesdays 3:30 PM (Weather Permitting)",
      desc: "Open-air amphitheater lawn used for autumn intramurals, Commencement, and accredited Screaming practicums."
    },
    {
      id: "pegasus-field",
      num: 7,
      name: "Pegasus Field & Fieldhouse",
      category: "Athletics",
      px: 82, py: 78,
      image: "assets/athletics-field.jpg",
      imageAlt: "Pegasi athletes on the turf at Pegasus Field",
      hours: "Daily, 6:00 AM – 11:00 PM",
      desc: "Home to 17 Division III Pegasi varsity teams, turf stadium, and the indoor Salamander Probability Track."
    },
    {
      id: "global-center",
      num: 8,
      name: "Global Innovation Center",
      category: "Research",
      px: 28, py: 30,
      image: "assets/hero-global-campus.jpg",
      imageAlt: "Brick-and-glass Global Innovation Center lobby",
      hours: "Mon–Fri, 8:30 AM – 7:00 PM",
      desc: "Coordinates semester exchanges and venture cohorts between Chagrin Falls, Palo Alto, and Dubai."
    },
    {
      id: "pegasus-hall",
      num: 9,
      name: "Pegasus Hall Residence",
      category: "Residential",
      px: 42, py: 67,
      image: "assets/campus-quad.jpg",
      imageAlt: "Tree-lined brick residential walk on Craig University’s central campus",
      hours: "Residents and guests, daily",
      desc: "First-year residence hall south-west of the Plaza, with shared kitchens, a ground-floor laundry, and the famously overbooked north lounge."
    },
    {
      id: "founders-loft",
      num: 10,
      name: "Founders Loft Residence",
      category: "Residential",
      px: 57, py: 69,
      image: "assets/hero-main-quad.jpg",
      imageAlt: "Autumn brick campus walk near Old Main and the residential district",
      hours: "Residents and guests, daily",
      desc: "Upper-division residence above the south-east arcade, with studio rooms, a communal reading room, and direct access to Pegasus Field."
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
