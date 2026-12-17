/* =====================================================================
   REKINDLE site content that changes over time.
   To add an item, copy an existing object, paste it at the TOP of its
   list, and edit the fields. Dates use "YYYY-MM-DD" (or "YYYY-MM").
   ===================================================================== */

window.REKINDLE = {

  /* Google Form link for the Contact page. */
  contactForm: "https://forms.gle/SUPP9zczjbM3FBUx6",

  /* Set to true to show the "Wildfire data" page in the menu. */
  showWildfireData: false,

  /* Announcement bar shown under the menu on every page. Set to null to hide it. */
  banner: {
    label: "New",
    text: "Four institutions are working together on REKINDLE, a $2 million NSF project on cascading wildfire disasters",
    url: "news.html"
  },

  /* National Science Foundation awards. University at Buffalo is listed first. */
  awards: [
    { inst: "University at Buffalo", id: "2623901", pi: "Sayanti Mukherjee", role: "Principal Investigator (Lead)" },
    { inst: "University of California, Berkeley", id: "2623902", pi: "Marta González", role: "Principal Investigator" },
    { inst: "Northeastern University", id: "2623903", pi: "Auroop R. Ganguly", role: "Principal Investigator" },
    { inst: "Pacific Northwest National Laboratory (award held by Battelle Memorial Institute)", id: "2623904", pi: "Andre Coleman", role: "Principal Investigator" }
  ],

  /* News & media. type is one of: Media, Grant, Event, Award, Paper, Talk */
  news: [
    {
      date: "2026-11-13", type: "Award",
      title: "Samrat (Sam) Chatterjee wins the 2026 SRA Outstanding Risk Analysis Practitioner Award",
      text: "The Society for Risk Analysis recognized Samrat (Sam) Chatterjee, REKINDLE co-principal investigator and chief data scientist and team leader at Pacific Northwest National Laboratory, for his work in risk analysis practice.",
      source: "Pacific Northwest National Laboratory",
      url: "https://www.pnnl.gov/news-media/chatterjee-wins-outstanding-risk-analysis-practitioner-award",
      photo: "event-sra2026-chatterjee-award.jpg"
    },
    {
      date: "2026-09-14", type: "Grant",
      title: "NSF funds REKINDLE, a $2 million project on wildfire resilience",
      text: "The project brings together Northeastern University, Pacific Northwest National Laboratory, University at Buffalo and University of California, Berkeley.",
      source: "University at Buffalo News",
      url: "https://www.buffalo.edu/news/releases/2026/09/university-at-buffalo-national-science-foundation-wildfire-resilience.html"
    },
    {
      date: "2026-09-14", type: "Media",
      title: "The Buffalo News covers REKINDLE",
      text: "Coverage of the $2 million National Science Foundation project on wildfire resilience.",
      source: "The Buffalo News",
      url: "https://buffalonews.com/news/community/article_fa603011-f3dc-5f8d-8df2-677245b37a94.html"
    },
    {
      date: "2026-08-31", type: "Media",
      title: "Northeastern University joins the REKINDLE project",
      text: "Northeastern University's College of Engineering describes its part in the $2 million NSF-funded effort to build resilience against wildfire and its cascading aftershocks.",
      source: "Northeastern University College of Engineering",
      url: "https://coe.northeastern.edu/news/northeastern-joins-2m-nsf-funded-effort-to-build-resilience-against-wildfire-and-its-cascading-aftershocks/"
    }
  ],

  /* Publications and other outputs that mention REKINDLE.
     kind is one of: paper, talk (conference papers and presentations), other  */
  outputs: [
    { kind: "talk", year: 2026, title: "Beyond the Burn Scar: AI-powered Models to Build Resilience Against Wildfire and the Cascading Post-Fire Hazards",
      authors: "Presented by Sayanti Mukherjee and Samrat Chatterjee on December 8, 2026", venue: "SRA 2026 Annual Meeting, Atlanta, Georgia" },
    { kind: "talk", year: 2026, title: "Beyond Infrastructure Resilience Metrics: Exposing the Cascade from Wildfire-Induced Outages to Household Capability Loss and Structural Inequity in Southwestern U.S. Communities",
      authors: "Presented by Sayanti Mukherjee on December 8, 2026", venue: "SRA 2026 Annual Meeting, Atlanta, Georgia" },
    { kind: "talk", year: 2026, title: "From Fire Spread to Failure: AI-Based Modeling of Wildfire-Induced Cascading Disruptions in Power and Communication Systems Affecting Communities",
      authors: "Presented by Poulomee Roy and Sayanti Mukherjee on December 9, 2026", venue: "SRA 2026 Annual Meeting, Atlanta, Georgia" },
    /* Example (delete the comment marks to use):
    { kind: "paper", year: 2027, title: "Paper title",
      authors: "A. Author, B. Author", venue: "Journal or conference",
      url: "https://doi.org/..." },
    */
  ],

  /* Events and activities. Newest first is automatic. Photos go in this folder named event-
     and are listed by file name, for example photos: ["event-sra-2026.jpg"]. */
  events: [
    { date: "2026-12-06", title: "SRA 2026 Annual Meeting",
      place: "Atlanta, Georgia",
      text: "REKINDLE team members from the University at Buffalo and Pacific Northwest National Laboratory attended the Society for Risk Analysis Annual Meeting, held December 6 to 10, 2026.",
      talks: [
        { title: "Beyond the Burn Scar: AI-powered Models to Build Resilience Against Wildfire and the Cascading Post-Fire Hazards", presenter: "Sayanti Mukherjee and Samrat Chatterjee, December 8" },
        { title: "Beyond Infrastructure Resilience Metrics: Exposing the Cascade from Wildfire-Induced Outages to Household Capability Loss and Structural Inequity in Southwestern U.S. Communities", presenter: "Sayanti Mukherjee, December 8" },
        { title: "From Fire Spread to Failure: AI-Based Modeling of Wildfire-Induced Cascading Disruptions in Power and Communication Systems Affecting Communities", presenter: "Poulomee Roy and Sayanti Mukherjee, December 9" }
      ],
      photos: ["event-sra2026-team-banner.jpg", "event-sra2026-mukherjee-chatterjee.jpg"] }
  ],

  /* Students. Photos go in the site folder; set photo to the file name. */
  students: [
    { name: "Poulomee Roy", role: "PhD Student, Industrial and Systems Engineering", inst: "University at Buffalo", photo: "photo-roy.jpg",
      interests: "Critical infrastructure vulnerability under natural hazards; equity-based risk assessment; community resilience using AI and data-driven methods.",
      web: "https://oasis.eng.buffalo.edu/index.php/lab-team/" },
    { name: "Suramyaa Sarkar", role: "PhD Student, Industrial and Systems Engineering", inst: "University at Buffalo", photo: "photo-sarkar.jpg",
      interests: "Cyber-physical-social systems; IoT; decision support and systems engineering.",
      web: "https://oasis.eng.buffalo.edu/index.php/lab-team/" },
    { name: "Diyali Goswami", role: "Interdisciplinary PhD Candidate", inst: "Northeastern University", photo: "photo-goswami.jpg",
      interests: "AI and physics-informed AI systems for weather, water and earth systems.",
      email: "goswami.di@northeastern.edu", web: "https://sdslab.io/team/" }
  ],

  /* The four institutions. University at Buffalo is listed first. */
  partners: [
    { name: "University at Buffalo", url: "https://www.buffalo.edu", logo: "https://commons.wikimedia.org/wiki/Special:FilePath/University_at_Buffalo_logo.svg?width=400" },
    { name: "University of California, Berkeley", url: "https://www.berkeley.edu", logo: "https://commons.wikimedia.org/wiki/Special:FilePath/University_of_California%2C_Berkeley_logo.svg?width=400" },
    { name: "Northeastern University", url: "https://www.northeastern.edu", logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Northeastern_Wordmark.svg?width=400" },
    { name: "Pacific Northwest National Laboratory", url: "https://www.pnnl.gov", logo: "https://commons.wikimedia.org/wiki/Special:FilePath/PNNL_CENTER_FullColorSMALL.jpg?width=400" }
  ],

  /* External collaborators: organizations that provided letters of collaboration.
     To add one: save the logo in this folder as logo-name.png and copy a line below. */
  collaborators: [
    { name: "California Geological Survey, California Department of Conservation", logo: "logo-ca-geological-survey.png" },
    { name: "Resolute Associates LLC", logo: "logo-resolute-associates.png" },
    { name: "Natural Hazards Center", logo: "logo-natural-hazards-center.png" },
    { name: "National Laboratory of the Rockies", logo: "logo-national-laboratory-of-the-rockies.png" },
    { name: "Jet Propulsion Laboratory, California Institute of Technology", logo: "logo-jpl.png" },
    { name: "Verisk", logo: "logo-verisk.png" },
    { name: "Pyrologix", logo: "logo-pyrologix.png" },
    { name: "Naval Postgraduate School", logo: "logo-naval-postgraduate-school.png" },
    { name: "Cal Poly Pomona", logo: "logo-cal-poly-pomona.png" },
    { name: "Montecito Fire Department", logo: "logo-montecito-fire-department.png" }
  ]
};
