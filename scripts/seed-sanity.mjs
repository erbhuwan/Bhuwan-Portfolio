import { createReadStream, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "next-sanity";

const ROOT = process.cwd();

function loadEnvLocal() {
  const envPath = path.join(ROOT, ".env.local");
  if (!existsSync(envPath)) return;
  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const rawVal = trimmed.slice(eqIndex + 1).trim();
    const val = rawVal.replace(/^["']|["']$/g, "");
    if (!process.env[key] && val) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "1dowjz3h";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";
const token = process.env.SANITY_API_TOKEN;

if (!token) {
  console.error(
    "Missing SANITY_API_TOKEN. Add a Sanity Editor/Write token to .env.local and re-run `node scripts/seed-sanity.mjs`."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

async function uploadImageAsset(relPath, contentType) {
  const absPath = path.join(ROOT, relPath);
  if (!existsSync(absPath)) return null;
  const asset = await client.assets.upload(
    "image",
    createReadStream(absPath),
    {
      filename: path.basename(absPath),
      contentType,
    }
  );
  return {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: asset._id,
    },
  };
}

async function run() {
  console.log(`Seeding Sanity dataset "${dataset}" (${projectId})...`);

  const [portraitAsset, ogAsset, twitterAsset] = await Promise.all([
    uploadImageAsset("public/bhuwan-sketch.png", "image/png"),
    uploadImageAsset("public/og-image.png", "image/png"),
    uploadImageAsset("public/twitter-image.png", "image/png"),
  ]);

  const aboutPhotoDefs = [
    {
      path: "public/about/programming.jpg",
      alt: "Laptop screen displaying React and JavaScript programming code",
    },
    {
      path: "public/about/software-engineering.jpg",
      alt: "Dual-monitor software engineering workstation running code and UI",
    },
    {
      path: "public/about/embedded-systems.jpg",
      alt: "Microcontroller board, breadboard, relay module, and jumper wires for embedded systems",
    },
    {
      path: "public/about/electronics.jpg",
      alt: "Digital and analog electronics oscilloscopes displaying signal waveforms",
    },
    {
      path: "public/about/pcb.jpg",
      alt: "Macro view of backlit green printed circuit board traces and vias",
    },
    {
      path: "public/about/networking.jpg",
      alt: "Rack-mounted Ethernet switches and structured network patch cabling",
    },
    {
      path: "public/about/dbms.jpg",
      alt: "Illuminated data center server racks housing database infrastructure",
    },
    {
      path: "public/about/server-rack.jpg",
      alt: "High-density server rack patch panel with structured network cables",
    },
  ];

  const galleryPhotos = [];
  for (let i = 0; i < aboutPhotoDefs.length; i += 1) {
    const def = aboutPhotoDefs[i];
    const asset = await uploadImageAsset(def.path, "image/jpeg");
    if (asset) {
      galleryPhotos.push({
        _key: `photo-${i + 1}`,
        image: asset,
        alt: def.alt,
      });
    }
  }

  const documents = [
    {
      _id: "siteSettings",
      _type: "siteSettings",
      brandName: "Bhuwan",
      loaderRole: "Fullstack Developer",
      ...(portraitAsset ? { loaderPortrait: portraitAsset } : {}),
      resumeUrl:
        "https://drive.google.com/file/d/1dnAPHn3gpQyifeBU6230ILxr2HUNFTt7/view?usp=sharing",
      githubUrl: "https://github.com/erbhuwan",
      navLinks: [
        { _key: "nav-projects", label: "Projects", href: "/#projects", iconKey: "folder" },
        { _key: "nav-skills", label: "Skills", href: "/#skills", iconKey: "code" },
        { _key: "nav-about", label: "About", href: "/#about", iconKey: "user" },
        { _key: "nav-contact", label: "Contact", href: "/#contact", iconKey: "mail" },
      ],
      seo: {
        siteUrl: "https://bhuwanacharyaupadhyaya.com.np",
        siteTitle:
          "Bhuwan Acharya Upadhyaya — Fullstack Developer",
        metaDescription:
          "Portfolio of Bhuwan Acharya Upadhyaya, a Fullstack Developer from Pokhara, Nepal building fast web products, scalable TypeScript and Node.js backends, Python/Django APIs, and connected IoT systems.",
        keywords: [
          "Bhuwan Acharya Upadhyaya",
          "Fullstack Developer",
          "Next.js",
          "TypeScript",
          "Node.js",
          "NestJS",
          "Python",
          "Django",
          "IoT",
          "Pokhara",
          "Nepal",
        ],
        ...(ogAsset ? { ogImage: ogAsset } : {}),
        ...(twitterAsset ? { twitterImage: twitterAsset } : {}),
      },
    },
    {
      _id: "heroSection",
      _type: "heroSection",
      ...(portraitAsset ? { portrait: portraitAsset } : {}),
      portraitAlt: "Portrait sketch of Bhuwan Acharya Upadhyaya",
      roleEyebrow: "Fullstack Developer",
      headlinePrefix: "I build",
      morphPhrases: [
        "fast web products.",
        "reliable backends.",
        "scalable, clean APIs.",
        "connected IoT systems.",
      ],
      bio: {
        prefix: "I'm",
        fullName: "Bhuwan Acharya Upadhyaya",
        betweenNameAndLocation: "from",
        location: "Pokhara, Nepal",
        betweenLocationAndDegree: ", studying",
        degree: "Electronics & Information Engineering",
        suffix: "at IOE, WRC — helping teams ship reliable apps from UI to hardware.",
      },
      primaryCta: { label: "Hire me", href: "/#contact" },
      secondaryCta: { label: "View projects", href: "/#projects" },
      specialties: [
        {
          _key: "spec-frontend",
          title: "Frontend Development",
          description:
            "Building responsive, accessible and interactive web experiences using React, Next.js, TypeScript and modern UI technologies.",
          artworkKey: "frontend",
        },
        {
          _key: "spec-backend",
          title: "Backend & Systems Engineering",
          description:
            "Designing scalable APIs, database architectures, authentication systems, integrations and reliable backend infrastructure.",
          artworkKey: "backend",
        },
        {
          _key: "spec-embedded",
          title: "Embedded Systems & IoT",
          description:
            "Developing hardware-integrated solutions using microcontrollers, sensors, electronics, firmware and connected devices.",
          artworkKey: "embedded",
        },
      ],
    },
    {
      _id: "projectsSection",
      _type: "projectsSection",
      eyebrow: "Projects",
      headingPrefix: "Projects shipped from",
      headingHighlight: "idea to launch",
      headingSuffix: ".",
      description:
        "Filter by category or click any project to explore full details and screenshots.",
      allCategoryLabel: "All",
      calloutHeading: "Open to new builds",
      calloutDescription:
        "Have a web app, backend system, or hardware idea you'd like to build together?",
      calloutCta: { label: "Start a project", href: "/#contact" },
    },
    {
      _id: "skillsSection",
      _type: "skillsSection",
      eyebrow: "Skills & Stack",
      headingPrefix: "Tools and technologies I",
      headingHighlight: "build with",
      headingSuffix: ".",
      description:
        "From responsive interfaces and resilient APIs to microcontroller firmware and cloud infrastructure.",
      groups: [
        {
          _key: "grp-frontend",
          title: "Frontend & UI",
          bentoMode: "top-banner",
          gridSpan: "wide",
          curve: "arch",
          iconKey: "code",
          artworkKey: "frontend",
          skills: [
            { _key: "s-react", iconId: "react", label: "React" },
            { _key: "s-nextjs", iconId: "nextjs", label: "Next.js" },
            { _key: "s-ts", iconId: "ts", label: "TypeScript" },
            { _key: "s-js", iconId: "js", label: "JavaScript" },
            { _key: "s-tailwind", iconId: "tailwind", label: "Tailwind" },
            { _key: "s-vite", iconId: "vite", label: "Vite" },
          ],
        },
        {
          _key: "grp-backend",
          title: "Backend & APIs",
          bentoMode: "top-banner",
          gridSpan: "narrow",
          curve: "wave",
          iconKey: "server",
          artworkKey: "backend",
          skills: [
            { _key: "s-nodejs", iconId: "nodejs", label: "Node.js" },
            { _key: "s-express", iconId: "express", label: "Express" },
            { _key: "s-python", iconId: "python", label: "Python" },
            { _key: "s-django", iconId: "django", label: "Django" },
          ],
        },
        {
          _key: "grp-db",
          title: "Databases & Caching",
          bentoMode: "split-right",
          gridSpan: "wide",
          curve: "tilt",
          iconKey: "database",
          artworkKey: "database",
          skills: [
            { _key: "s-postgres", iconId: "postgres", label: "PostgreSQL" },
            { _key: "s-mongodb", iconId: "mongodb", label: "MongoDB" },
            { _key: "s-mysql", iconId: "mysql", label: "MySQL" },
            { _key: "s-redis", iconId: "redis", label: "Redis" },
            { _key: "s-firebase", iconId: "firebase", label: "Firebase" },
          ],
        },
        {
          _key: "grp-embedded",
          title: "Embedded Systems & IoT",
          bentoMode: "tall-hero",
          gridSpan: "tall",
          curve: "arch",
          iconKey: "cpu",
          artworkKey: "embedded",
          skills: [
            { _key: "s-cpp", iconId: "cpp", label: "C++" },
            { _key: "s-c", iconId: "c", label: "C" },
            { _key: "s-arduino", iconId: "arduino", label: "Arduino / ESP32" },
            { _key: "s-rpi", iconId: "raspberrypi", label: "Raspberry Pi" },
            { _key: "s-qt", iconId: "qt", label: "PyQt5" },
          ],
        },
        {
          _key: "grp-tooling",
          title: "Tooling & Cloud",
          bentoMode: "split-left",
          gridSpan: "wide",
          curve: "wave",
          iconKey: "terminal",
          artworkKey: "tooling",
          skills: [
            { _key: "s-git", iconId: "git", label: "Git" },
            { _key: "s-github", iconId: "github", label: "GitHub" },
            { _key: "s-docker", iconId: "docker", label: "Docker" },
            { _key: "s-linux", iconId: "linux", label: "Linux" },
            { _key: "s-postman", iconId: "postman", label: "Postman" },
            { _key: "s-vercel", iconId: "vercel", label: "Vercel" },
          ],
        },
      ],
    },
    {
      _id: "aboutSection",
      _type: "aboutSection",
      eyebrow: "About",
      headingPrefix: "Who I",
      headingHighlight: "am.",
      paragraphs: [
        "I'm Bhuwan Acharya Upadhyaya, a Fullstack Developer from Pokhara, Nepal, studying Electronics, Communication and Information Engineering at IOE, Western Regional Campus.",
        "I build reliable software across frontend interfaces, backend APIs, databases, and hardware-connected systems, and have mentored over 50 students in full-stack web development.",
      ],
      galleryPhotos,
      experienceEyebrow: "Experience",
      experienceHeadingPrefix: "Where I've",
      experienceHeadingHighlight: "worked.",
      experienceGroups: [
        {
          _key: "exp-freelance",
          company: "Freelancing",
          context: "Independent · Remote",
          isCurrent: true,
          roles: [
            {
              _key: "r-freelance",
              position: "Freelance Software Engineer",
              meta: "Full-Stack & Systems",
              period: "Present",
            },
          ],
        },
        {
          _key: "exp-technimus",
          company: "Technimus",
          context: "1 yr 1 mo · Kathmandu, Nepal · Remote",
          isCurrent: false,
          roles: [
            {
              _key: "r-tech-jr",
              position: "Junior Software Engineer",
              meta: "Full-time",
              period: "May 2025 – Mar 2026",
            },
            {
              _key: "r-tech-intern",
              position: "Full Stack Developer",
              meta: "Internship",
              period: "Mar 2025 – May 2025",
            },
          ],
        },
        {
          _key: "exp-softup",
          company: "SoftUp",
          context: "Pokhara, Nepal · Hybrid",
          isCurrent: false,
          roles: [
            {
              _key: "r-softup-intern",
              position: "Web Development Intern",
              meta: "Internship",
              period: "Jul 2024 – Nov 2024",
            },
          ],
        },
      ],
      educationEyebrow: "Education",
      educationHeadingPrefix: "Academic",
      educationHeadingHighlight: "foundation.",
      educationWatermark: "2022 – Present",
      educationItems: [
        {
          _key: "edu-ioe",
          degree:
            "Bachelor in Electronics, Communication and Information Engineering",
          institution: "Western Regional Campus, IOE, Tribhuwan University",
          period: "Mar 2022 – Present",
        },
      ],
      journeyEyebrow: "Journey",
      journeyHeadingPrefix: "My journey from",
      journeyHeadingHighlight: "2019",
      journeyHeadingSuffix: "to present.",
      journeyTimeline: [
        {
          _key: "j-2019",
          year: "2019",
          title: "Started with WordPress",
          description:
            "My programming journey began with WordPress, where I developed my first websites and became interested in how websites work.",
        },
        {
          _key: "j-2020",
          year: "2020",
          title: "Web Development Foundations",
          description:
            "Started working with HTML, CSS, JavaScript and PHP, building a stronger foundation in web development.",
        },
        {
          _key: "j-2021",
          year: "2021",
          title: "React & Modern Frontend",
          description:
            "Moved into React.js and modern frontend development, focusing on reusable components and interactive user interfaces.",
        },
        {
          _key: "j-2022",
          year: "2022",
          title: "Engineering Journey",
          description:
            "Started my Bachelor's degree in Electronics and Communication Engineering while continuing to grow as a software developer.",
        },
        {
          _key: "j-2023",
          year: "2023",
          title: "Python & Backend Development",
          description:
            "Explored Python and Django while becoming increasingly interested in backend development, APIs and server-side systems.",
        },
        {
          _key: "j-2024",
          year: "2024",
          title: "Full-Stack Development",
          description:
            "Expanded into Node.js, NestJS and TypeScript, working across frontend, backend, databases and complete application architecture.",
        },
        {
          _key: "j-2025",
          year: "2025",
          title: "Building Real-World Systems",
          description:
            "Focused on building production-oriented applications involving authentication, payments, background processing, real-time systems and complex business workflows.",
        },
        {
          _key: "j-2026",
          year: "2026 - Present",
          title: "Software Engineering",
          description:
            "Continuing to build scalable systems and real-world products while exploring system design, infrastructure and software engineering practices.",
        },
      ],
    },
    {
      _id: "contactSection",
      _type: "contactSection",
      eyebrow: "Have a project in mind?",
      heading: "Let's Talk",
      description:
        "Open to full-stack web, backend, and IoT collaborations. Email or reach out below.",
      email: "hello@bhuwanacharyaupadhyaya.com.np",
      socialLinks: [
        { _key: "soc-github", platform: "github", label: "GitHub", url: "https://github.com/erbhuwan" },
        { _key: "soc-linkedin", platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/bhuwanacharya/" },
        { _key: "soc-x", platform: "x", label: "X", url: "https://x.com/imbhuwanacharya" },
        { _key: "soc-instagram", platform: "instagram", label: "Instagram", url: "https://www.instagram.com/bhuvi_bhuwan" },
        { _key: "soc-facebook", platform: "facebook", label: "Facebook", url: "https://www.facebook.com/bhuwanacharya.998" },
        { _key: "soc-whatsapp", platform: "whatsapp", label: "WhatsApp", url: "https://wa.me/9779745701384" },
      ],
      copyrightText: "© 2026 Bhuwan Acharya Upadhyaya. All rights reserved.",
    },
  ];

  const tx = client.transaction();
  for (const doc of documents) {
    tx.createIfNotExists(doc);
  }
  await tx.commit();
  console.log("Seeded 6 Sanity singleton documents successfully.");
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
