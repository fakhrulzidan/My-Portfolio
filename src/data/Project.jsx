import arcrun from "../assets/images/project/arcrun-modal.png";
import jogtrip from "../assets/images/project/jogtrip-modal.png";
import gardapentagon from "../assets/images/project/garda-pentagon-modal.png";
import walkrun from "../assets/images/project/walkrun-modal.png";
import portfolio from "../assets/images/project/portfolio-modal.png";
import textsummarizer from "../assets/images/project/textsummarizer-app-modal.png";

const projects = [
  {
    title: "Personal Portfolio Website",
    category: "Web Application",
    image: portfolio,

    description:
      "A personal portfolio website designed and developed to showcase my projects, skills, and professional profile. The website emphasizes modern UI design, smooth animations, responsive layouts, and reusable component architecture.",

    type: "Personal Project",
    role: "Frontend Developer",
    date: "Feb 2025 – Present",

    highlights: [
      "Designed and implemented fully responsive layouts optimized for mobile, tablet, and desktop devices",
      "Built reusable and scalable UI components using React with clean component architecture",
      "Applied modern UI/UX principles with smooth animations, glassmorphism, and interactive elements",
    ],

    tech: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "Vite",
      "Responsive Design",
      "UI/UX Design",
    ],

    github: "https://github.com/fakhrulzidan/My-Portfolio.git",
    demo: "https://fakhrulzidan.vercel.app/",
  },
  {
    title: "Arcrun Mobile App",
    category: "Mobile App",
    image: arcrun,

    description:
      "Arcrun is a mobile running application designed for runners and event organizers. The app allows users to discover running events, purchase event tickets, manage their running profile, and view event locations on an interactive map. Event organizers can create and manage running events, including location setup using Google Maps integration.",

    type: "Team Project",
    role: "Android Developer",
    date: "Oct 2024 - Dec 2024",

    highlights: [
      "Owned and developed the Event Organizer (EO) app, focusing on event creation and management features",
      "Implemented event data handling using Firebase Realtime Database for EO workflows",
      "Integrated Google Maps API for event location input (EO) and location visualization with markers (User application)",
    ],

    tech: [
      "Kotlin",
      "Firebase Authentication",
      "Firebase Realtime",
      "Google Maps API",
      "Android Studio",
    ],

    github: [
      {
        label: "EO App Repo",
        url: "https://github.com/fakhrulzidan/Arcrun-EO.git",
      },
      {
        label: "User App Repo",
        url: "https://github.com/RayhanAymanMangku/arcrun.git",
      },
    ],
    demo: null,
  },
  {
    title: "JogTrip",
    category: "Mobile App",
    image: jogtrip,
    description:
      "JogTrip is an Android application that displays tourist destinations in Yogyakarta. The app presents location-based content with detailed information, focusing on clean UI implementation and fundamental Android development best practices. This project was developed as a final submission for an official Dicoding Android certification.",

    highlights: [
      "Developed an Android application using Kotlin following Android development best practices",
      "Implemented UI layouts and navigation to display tourism destination data",
      "Completed the project as a final submission for an official Dicoding Android certification",
    ],

    type: "Certification Project (Dicoding Academy)",
    role: "Android Developer",
    tech: ["Kotlin", "Android Studio", "XML Layout"],
    date: "Jan 2025",

    github: "https://github.com/fakhrulzidan/Dicoding-Submition.git",
    demo: null,
  },
  {
    title: "Text Summarizer Mobile App",
    category: "Mobile App",
    image: textsummarizer,
    description:
      "Text Summarizer Mobile App is an Android application that allows users to generate concise summaries from long text directly on their mobile device. The app communicates with a backend Text Summarizer API to process user input and return summarized results efficiently." +
      "The application is built using Jetpack Compose for a modern declarative UI and follows a clean networking approach using Retrofit and Kotlin Coroutines to handle asynchronous API requests.",

    type: "Personal Project",
    role: "Android Developer",
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Android Studio",
      "Retrofit 2",
      "Kotlin Coroutines",
      "Python Flask API",
    ],
    date: "Jul 2025",
    highlights: [
      "Developed Android application using Kotlin and Jetpack Compose",
      "Implemented asynchronous REST API communication using Retrofit and Kotlin Coroutines",
      "Integrated Android client with a Python Flask–based backend API",
    ],

    github: "https://github.com/fakhrulzidan/Mobile-Text-Summarizer.git",
    demo: null,
  },
  {
    title: "Text Summarizer API",
    category: "Backend / API",
    image: textsummarizer, // diagram API / screenshot response JSON

    description:
      "Text Summarizer API is a RESTful backend service built with Python and Flask to support a mobile text summarization application. The API performs extractive summarization using NLTK and is designed for easy integration with mobile clients.",

    type: "Supporting Project",
    role: "Backend Developer",
    date: "Jun 2025",

    highlights: [
      "Developed a RESTful text summarization API using Python and Flask",
      "Implemented extractive summarization logic using NLTK based on word frequency analysis",
      "Designed configurable API responses to support integration with a mobile application",
    ],

    tech: ["Python", "Flask", "NLTK", "REST API"],

    github: "https://github.com/fakhrulzidan/Mobile-Text-Summarize-API.git",
  },
  {
    title: "Garda Pentagon",
    category: "Web Application",
    image: gardapentagon,

    description:
      "Garda Pentagon is a web-based guest book and administration system developed for Pengadilan Tinggi Agama Gorontalo. The application allows public visitors to submit their information through a guest form, while administrators can securely manage and export guest data through an admin dashboard.",

    type: "Client Project",
    role: "Web Developer",
    date: "Oct 2025 - Nov 2025",

    highlights: [
      "Developed a web-based guest book system with public submission and admin management features",
      "Implemented authentication-protected admin dashboard for managing and exporting guest data",
      "Built dynamic data handling using PHP and MySQL for real-time database interaction",
    ],

    tech: ["PHP", "MySQL", "HTML", "JavaScript", "Tailwind CSS"],

    github: "https://github.com/faizjauzah/garda-pentagon",
    demo: "https://garda-pentagon.pta-gorontalo.net/",
  },
  {
    title: "Walk/Run Training App for Beginner Runners",
    category: "Mobile App",
    image: walkrun, // screenshot aplikasi atau frame dari video demo

    description:
      "A mobile running-training application for beginner runners, built as my undergraduate thesis. The app implements Jeff Galloway's Run-Walk-Run method with five preset difficulty levels and uses Human Activity Recognition (HAR) based on smartphone accelerometer data to validate whether users actually follow the walk and run intervals during a session. The HAR model is built with deep learning and was documented in an IEEE-format paper.",

    type: "Undergraduate Thesis",
    role: "Mobile & Machine Learning Developer",
    date: "Nov 2025 – Nov 2026",

    highlights: [
      "Implemented the Run-Walk-Run training method with five preset difficulty levels and structured interval schedules for beginner runners",
      "Built a HAR-based compliance validation that checks from sensor data whether the user is walking or running in each interval",
      "Trained and compared a DeepConvLSTM model on the WISDM dataset across 7 configurations, reaching 90.12% accuracy",
    ],

    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Deep Learning",
      "DeepConvLSTM",
      "Human Activity Recognition",
      "WISDM Dataset",
      "PyTorch",
    ],

    github: "https://github.com/fakhrulzidan/Final-Project",
    demo: "https://drive.google.com/file/d/1FgYSlMXPZeukd_B8XrTsY2P0XN1zdwuI/view?usp=sharing",
  },
];

export default projects;
