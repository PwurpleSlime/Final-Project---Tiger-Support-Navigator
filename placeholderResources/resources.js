"use strict";

(function (app) {
  // This built-in list keeps the directory usable when localhost:8000 is unavailable.
  app.placeholderResources = [
    {
      id: "academic-success",
      name: "Academic Success Programs",
      category: "Academics",
      description: "A starting point for academic coaching, tutoring, study tips, and tools for managing college coursework.",
      who: "Students adjusting to college coursework or working toward academic goals.",
      location: "Fischli-Wills Center for Student Success, first floor; online tutoring is also linked from the page.",
      availability: "both",
      nextStep: "Visit the program page or email success@fhsu.edu.",
      url: "https://www.fhsu.edu/success/asp/"
    },
    {
      id: "success-coaching",
      name: "Success Coaching",
      category: "Academics",
      description: "One-on-one help with study strategies, textbook reading, note-taking, time management, and test preparation.",
      who: "Students who want individualized academic strategies and support.",
      location: "Fischli-Wills Center for Student Success, first floor; sessions can be scheduled in Navigate360.",
      availability: "both",
      nextStep: "Call 785-628-5050, email success@fhsu.edu, visit the center, or schedule in Navigate360.",
      url: "https://www.fhsu.edu/success/asp/success-coaching/"
    },
    {
      id: "free-tutoring",
      name: "Free Tutoring",
      category: "Academics",
      description: "Peer tutoring for most general education courses, including subjects such as math, science, languages, and English.",
      who: "Students seeking help with course concepts; tutors are available for most general education courses.",
      location: "Fischli-Wills Center for Student Success, first floor, Area 142; appointments can be scheduled online.",
      availability: "on-campus",
      nextStep: "Call 785-628-5050, email success@fhsu.edu, visit the center, or schedule in Navigate360.",
      url: "https://www.fhsu.edu/success/asp/free-tutoring/"
    },
    {
      id: "online-tutoring",
      name: "Online Tutoring",
      category: "Academics",
      description: "Connect with live tutors, schedule tutoring, use writing support, and access study tools online.",
      who: "Students currently registered in FHSU online courses.",
      location: "Online through Workday: open the myFHSU icon and choose Online Tutoring under Academics.",
      availability: "online",
      nextStep: "Sign in to Workday and select Online Tutoring, or email success@fhsu.edu with questions.",
      url: "https://www.fhsu.edu/success/online/tutoring/"
    },
    {
      id: "tiger-pantry",
      name: "Tiger Pantry",
      category: "Basic needs",
      description: "A campus place to access food, nutrition information, toiletry items, and some cleaning supplies.",
      who: "Students, faculty, and staff; the page describes access for campus community members.",
      location: "Memorial Union, first floor, Chestnut Room.",
      availability: "on-campus",
      nextStep: "Check the official page for current pantry information and campus events.",
      url: "https://www.fhsu.edu/food-and-hunger/"
    },
    {
      id: "victor-garden",
      name: "Victor E. Garden",
      category: "Basic needs",
      description: "A campus community garden with seasonal work sessions and produce shared through Tiger Pantry.",
      who: "All students, faculty, staff, and alumni are welcome to volunteer; the page says food insecurity is not required to join.",
      location: "East of and downhill from the Robbins Center; work sessions take place during planting and harvesting seasons.",
      availability: "on-campus",
      nextStep: "Read the Food and Hunger Initiatives page for garden details and seasonal sessions.",
      url: "https://www.fhsu.edu/food-and-hunger/"
    },
    {
      id: "emergency-fund",
      name: "Student Emergency Assistance Fund",
      category: "Financial support",
      description: "Temporary assistance for urgent circumstances that affect a student's personal or academic life.",
      who: "Registered FHSU students who demonstrate urgent need after exhausting other forms of financial assistance; approval is not guaranteed.",
      location: "Contact Health and Wellness Services at the Fischli-Wills Center for Student Success, third floor, Room 301.",
      availability: "on-campus",
      nextStep: "Contact Health and Wellness Services at 785-628-4401 or healthcenter@fhsu.edu to ask about current guidance.",
      url: "https://www.fhsu.edu/sga/student-emergency-fund"
    },
    {
      id: "counseling",
      name: "Counseling Services",
      category: "Wellness",
      description: "Counseling support for a range of concerns, including stress, anxiety, grief, relationships, and college transition.",
      who: "The linked page describes counseling services for students; contact the office for current information.",
      location: "On site; phone or telehealth may be available. Ask the office about options.",
      availability: "both",
      nextStep: "Use the official page to contact the office and ask about scheduling.",
      url: "https://www.fhsu.edu/health-and-wellness/counseling/"
    },
    {
      id: "medical-services",
      name: "Medical Services",
      category: "Wellness",
      description: "On-campus medical care and wellness support from health professionals.",
      who: "The linked page does not specify eligibility; contact the office to confirm current services and requirements.",
      location: "On the FHSU campus. Appointment information is available from the official page.",
      availability: "on-campus",
      nextStep: "Check the appointments page linked from the official site. Confirm insurance and costs with the office.",
      url: "https://www.fhsu.edu/health-and-wellness/medical/"
    },
    {
      id: "tigertech",
      name: "TigerTech Student Support",
      category: "Technology",
      description: "Student technology help for topics such as Blackboard, email, Wi-Fi, software, MFA, and account access.",
      who: "Current FHSU students; the support page also includes future and affiliate students.",
      location: "Online support resources, with a contact option for TigerTech if you cannot find an answer.",
      availability: "online",
      nextStep: "Browse the student support topics or follow the TigerTech contact link on the page.",
      url: "https://www.fhsu.edu/technology/support-students"
    },
    {
      id: "library",
      name: "Forsyth Library",
      category: "Learning resources",
      description: "Research help, online articles and ebooks, technology equipment, and other library services.",
      who: "On-campus and online students; the library page describes services for both.",
      location: "In person on campus and online. Online students can access library materials from any device.",
      availability: "both",
      nextStep: "Choose the on-campus or online student section on the library page to find a service.",
      url: "https://www.fhsu.edu/library/"
    },
    {
      id: "career-development",
      name: "Career Development",
      category: "Career planning",
      description: "Career preparation resources for resumes, interviews, networking, job searches, internships, and events.",
      who: "All students can use online tools or visit with a professional staff member.",
      location: "Online tools and professional staff appointments; check the official page for current contact options.",
      availability: "both",
      nextStep: "Browse the career topic you want to work on and use the page's contact or appointment guidance.",
      url: "https://www.fhsu.edu/career/"
    },
    {
      id: "tailored-for-tigers",
      name: "Tailored for Tigers",
      category: "Career planning",
      description: "A professional clothing closet for interviews, business presentations, career fairs, and other professional activities.",
      who: "All FHSU students, according to the official page.",
      location: "Fischli-Wills Center for Student Success, first floor. Check in at the front desk before visiting.",
      availability: "on-campus",
      nextStep: "Check the official page for current visiting instructions and contact Career Development at 785-628-4260.",
      url: "https://www.fhsu.edu/tailored-for-tigers/"
    }
  ];
})(window.TigerSteps = window.TigerSteps || {});
