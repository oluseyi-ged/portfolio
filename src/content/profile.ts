/**
 * Everything about you that is not a project, a role or a post.
 * Edit freely: nothing here is derived or computed.
 */

export const profile = {
  name: "Oluwaseyi Komolafe",
  shortName: "Oluwaseyi",

  /** The hero sentence. Keep it under 60 characters so it stays on one line. */
  line: "I build the apps Nigerians pay with.",

  /** Sits under the hero sentence and in the page description. */
  blurb:
    "Senior frontend and mobile developer in Lagos, open to remote worldwide.",

  role: "Senior frontend & mobile developer",
  location: "Lagos, Nigeria",
  timezone: "GMT+1",
  availability: "Open to remote work worldwide, full-time or contract.",

  email: "oluseyi.ged@gmail.com",
  phone: "+234 813 629 2202",

  links: {
    github: "https://github.com/oluseyi-ged",
    linkedin: "https://www.linkedin.com/in/oluseyi-ged/",
    devto: "https://dev.to/royged",
    medium: "https://medium.com/@oluseyi.ged",
    x: "https://x.com/royged",
  },
} as const;

export const social = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Dev.to", href: profile.links.devto },
  { label: "X", href: profile.links.x },
] as const;

/** What you build with. Frontend and mobile lead; backend is listed second. */
export const skills = [
  {
    group: "Frontend & mobile",
    items: [
      "React Native",
      "React",
      "Next.js",
      "TypeScript",
      "Expo",
      "Redux Toolkit",
      "RTK Query",
      "Styled Components",
      "Tailwind CSS",
      "Flutter",
    ],
  },
  {
    group: "Backend",
    items: ["NestJS", "WebSockets", "Authentication", "REST APIs", "GraphQL"],
  },
  {
    group: "Craft",
    items: [
      "Clean architecture",
      "Jest",
      "Accessibility",
      "Performance profiling",
      "Design systems",
    ],
  },
] as const;

export const education = {
  school: "Obafemi Awolowo University",
  degree: "BSc Engineering Physics",
  place: "Nigeria",
} as const;
