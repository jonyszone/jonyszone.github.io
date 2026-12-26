/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Shafi Ul Islam",
  title: "Senior Mobile Engineer",
  subTitle:
    "I build mobile apps in Flutter and native Android, and often the backend too, these days mostly in Rust. I started out in Android with Java, moved into Flutter in 2023 and added Kotlin later. 4+ years in, I work as a Senior Software Engineer at Cyberdyne Technology Ltd.",
  resumeLink: "", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/jonyszone",
  linkedin: "https://www.linkedin.com/in/shafi-ul-islam/",
  gmail: "jonyszone@gmail.com",
  // gitlab: "https://gitlab.com/saadpasta",
  facebook: "https://www.facebook.com/itsmeshafiul",
  twitter: "https://twitter.com/JONYSZONE",
  medium: "https://medium.com/@jonyszone",
  // stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I Build",
  subTitle:
    "MOBILE APPS IN FLUTTER AND NATIVE ANDROID, WITH THE BACKEND BEHIND THEM",
  skills: [
    "Cross-platform Android and iOS apps in Flutter, with GetX and Provider",
    "Native Android apps in Java and Kotlin, with MVVM and offline storage",
    "Backends and REST APIs, now mostly in Rust, and also in Laravel and FastAPI",
    "AI features with the OpenAI and Gemini APIs, like voice input and chat assistants",
    "Firebase, Retrofit, OkHttp and other third-party services"
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Android",
      fontAwesomeClassname: "fab fa-android"
    },
    {
      skillName: "Flutter",
      fontAwesomeClassname: "fas fa-mobile-alt"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "Kotlin",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "Dart",
      fontAwesomeClassname: "fas fa-bullseye"
    },
    {
      skillName: "Rust",
      fontAwesomeClassname: "fab fa-rust"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "Firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "REST API",
      fontAwesomeClassname: "fas fa-network-wired"
    },
    {
      skillName: "MVVM",
      fontAwesomeClassname: "fas fa-layer-group"
    },
    {
      skillName: "Play Store",
      fontAwesomeClassname: "fab fa-google-play"
    },
    {
      skillName: "Linux",
      fontAwesomeClassname: "fab fa-linux"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Northern University Bangladesh",
      logo: require("./assets/images/northern.png"),
      subHeader: "B.Sc. in Computer Science and Engineering",
      duration: "January 2016 - April 2021",
      desc: "Studied software engineering, discrete mathematics, operating systems and more."
    },
    {
      schoolName: "Palashbari Govt. College",
      logo: require("./assets/images/palashbari.png"),
      subHeader: "Higher Secondary, Science",
      duration: "September 2011 - April 2014",
      desc: "Ranked in the top 10% of the program."
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Android App Development", //Insert stack or technology you have experience in
      progressPercentage: "95%" //Insert relative proficiency in percentage
    },
    {
      Stack: "IOS App Development", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "71%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "65%"
    },
    {
      Stack: "Programming",
      progressPercentage: "71%"
    }
  ],
  displayCodersrank: true // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Cyberdyne Technology Ltd.",
      companylogo: require("./assets/images/cyberdyne_full.png"),
      date: "September 2025 – Present",
      desc: "I build and maintain Flutter apps for enterprise clients on Android and iOS, and work on their backends.",
      descBullets: [
        "Work on Connect Donor with the team, on both the app and the backend",
        "Write native Swift and Kotlin code where Flutter plugins fall short",
        "Build APIs, now mostly in Rust and also in Laravel and FastAPI",
        "Write unit, widget and integration tests, and review teammates' pull requests"
      ]
    },
    {
      role: "Founder and Full Stack Developer",
      company: "ShafixLab",
      companylogo: require("./assets/images/shafixlab.svg").default,
      date: "January 2026 – Present",
      desc: "I'm starting my own small studio for mobile and web apps.",
      descBullets: ["Built its website and deployed it on Vercel"]
    },
    {
      role: "Freelance Flutter Developer",
      company: "Self-employed",
      date: "February 2025 – August 2025",
      desc: "I worked on a client's cash management app in Flutter, on its finance features."
    },
    {
      role: "Mobile App Developer",
      company: "Krazy IT Pty Ltd.",
      companylogo: require("./assets/images/krazyit.webp"),
      date: "November 2023 – January 2025",
      desc: "I built production Flutter apps for international clients from the company's Bangladesh office, and started using Kotlin midway.",
      descBullets: [
        "Worked on the Geekify customer app",
        "Built reusable UI components and GetX patterns",
        "Integrated REST APIs and third-party services, and worked on app store optimization"
      ]
    },
    {
      role: "Android Developer",
      company: "SEO Expate Bangladesh Ltd.",
      companylogo: require("./assets/images/seoexpate.png"),
      date: "July 2022 – October 2023",
      desc: "I built client Android apps in Java with MVVM, and worked on Flutter projects from mid-2023.",
      descBullets: [
        "Integrated Firebase and REST APIs with Retrofit and OkHttp",
        "Added offline storage with SQLite and synced it with remote backends",
        "Fixed production bugs and shipped regular updates"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "APPS I'VE WORKED ON, MOSTLY AS PART OF A TEAM",
  projects: [
    {
      projectName: "Connect Donor",
      projectDesc:
        "Blood donation app with donor search, emergency requests and push notifications. It's a team project at Cyberdyne Technology, and I worked on both the mobile app and the backend. Flutter, Laravel, MySQL.",
      footerLink: [
        {
          name: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.cyberdyne.blood"
        },
        {
          name: "App Store",
          url: "https://apps.apple.com/us/app/connect-donor/id6755453711"
        }
      ]
    },
    {
      image: require("./assets/images/geekify.png"),
      projectName: "Geekify (customer app)",
      projectDesc:
        "App for booking a technician from an Australian tech support company. At Krazy IT I added a Gemini AI assistant with voice input and redesigned the home, store and cart pages. Flutter, GetX, Gemini API.",
      footerLink: [
        {
          name: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.krazyit.geekify"
        },
        {
          name: "App Store",
          url: "https://apps.apple.com/au/app/geekify-technologies-by-geeks/id1665418506"
        }
      ]
    },
    {
      image: require("./assets/images/pmr.jpg"),
      projectName: "Personal Medical Record (PMR)",
      projectDesc:
        "Healthcare app for patient records, lab results and PDF reports, with role-based access. Flutter, Laravel, MySQL."
    },
    {
      image: require("./assets/images/seo_school.png"),
      projectName: "School Management System",
      projectDesc:
        "App for students, teachers and administrators with attendance, results and announcements. Android, Java, Firebase, MVVM."
    }
  ],
  display: true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: "Certifications",
  subtitle: "Courses I've completed",

  achievementsCards: [
    {
      title: "Android Developer Fundamentals",
      subtitle:
        "BITM. I built TourMate, a travel app, and a daily expense tracker during the course.",
      image: require("./assets/images/logo_bitm.png"),
      imageAlt: "BITM logo",
      footerLink: []
    },
    {
      title: "C++ and Java: The Complete Guide",
      subtitle: "LEADS. Programming fundamentals with C++ and Java.",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MY BELIEF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    //"https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+8801773405828",
  email_address: "jonyszone@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "jonyszone", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
