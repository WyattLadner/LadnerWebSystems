import type { Prize } from "@/lib/redeem"

export type Project = {
  name: string
  context: string
  description: string
  features: string[]
  image: string | null
  imageAlt: string
  href?: string
  linkLabel?: string
}

export type PrizeOption = {
  id: Exclude<Prize, "undecided">
  name: string
  short: string
  summary: string
  uses: string[]
  workHeading: string
  projects: Project[]
}

export const PRIZE_OPTIONS: PrizeOption[] = [
  {
    id: "website",
    name: "Website",
    short: "A custom site for your business or project.",
    summary:
      "A one-page website designed and built around what you need it to do. Your content, your look, set up so people can find what they came for on any device.",
    uses: [
      "Small business website",
      "Personal brand or portfolio",
      "Organization or community project",
      "Landing page for a product or service",
      "Personal project",
    ],
    workHeading: "Websites I've built",
    projects: [
      {
        name: "Flatline MMA",
        context: "Bay Saint Louis, MS",
        description:
          "The website for the gym running this scavenger hunt. Members and newcomers can check the class schedule, see events, and get in touch with the team.",
        features: ["Schedule and pricing", "Events and photos", "Kid sponsorship page", "Merch and browser games"],
        image: "/redeem/flatline-mma.webp",
        imageAlt: "Flatline MMA website homepage",
        href: "https://flatlinemixedmartialarts.com",
        linkLabel: "Visit site",
      },
      {
        name: "Hancock Amusement",
        context: "Gulf Coast, MS",
        description:
          "A redesigned site for a regional amusement and gaming company, giving league players an easier way to check standings, stats, and schedules.",
        features: ["League standings and stats", "Schedules", "Company information", "Mobile optimized"],
        image: "/redeem/hancock-amusement.webp",
        imageAlt: "Hancock Amusement website homepage",
        href: "https://hancockamusement.com",
        linkLabel: "Visit site",
      },
    ],
  },
  {
    id: "mini-game",
    name: "Mini-Game",
    short: "A custom browser game with your idea.",
    summary:
      "A browser game built around an idea we agree on: your friends, your business, an inside joke. It plays on phones and computers with nothing to install, so you can share it with a link.",
    uses: [
      "A game starring your friends or family",
      "A game for a business or organization",
      "Simple arcade-style game",
      "Trivia or quiz game",
      "Promotional or branded game",
      "Just for fun",
    ],
    workHeading: "Games I've built",
    projects: [
      {
        name: "Flatline Pirates",
        context: "Made for Flatline MMA",
        description:
          "A sailing adventure where the crew, coaches, and Pirate King are real Flatline members. Work your way up the belts, battle rival ships, and take on Flatline Keep.",
        features: ["Real people as characters", "Progress saves in the browser", "Leaderboard"],
        image: "/redeem/flatline-pirates.webp",
        imageAlt: "Flatline Pirates title screen",
        href: "https://www.flatlinemixedmartialarts.com/game/",
        linkLabel: "Play it",
      },
      {
        name: "Sprawl or Brawl",
        context: "Made for Flatline MMA",
        description:
          "A fast MMA reaction game. Read your opponent's tells, slip, duck, sprawl, and check, then counter to finish the fight.",
        features: ["Touch and keyboard controls", "Opponent ladder with rising difficulty", "Leaderboard"],
        image: "/redeem/sprawl-or-brawl.webp",
        imageAlt: "Sprawl or Brawl gameplay showing two fighters in the cage",
        href: "https://www.flatlinemixedmartialarts.com/games/sprawl-or-brawl/",
        linkLabel: "Play it",
      },
      {
        name: "Call the Combo",
        context: "Made for Flatline MMA",
        description:
          "A first-person pad-work memory game. Coach calls a combo, you throw it back. It grows every round, and one mistake ends it.",
        features: ["Sound effects", "Growing combos", "Leaderboard"],
        image: "/redeem/call-the-combo.webp",
        imageAlt: "Call the Combo title screen",
        href: "https://www.flatlinemixedmartialarts.com/games/call-the-combo/",
        linkLabel: "Play it",
      },
    ],
  },
  {
    id: "web-app",
    name: "Web App",
    short: "A tailored web application or tool.",
    summary:
      "A focused tool that does one job well: tracking, calculating, scheduling, or organizing something you deal with often. We define exactly what it does before I build it.",
    uses: [
      "Personal productivity tool",
      "Fitness or workout tracker",
      "Custom calculator",
      "Scheduling or organizing tool",
      "Simple business management tool",
      "Progress tracker",
    ],
    workHeading: "Apps I've built",
    projects: [
      {
        name: "Fight Camp",
        context: "Personal app, in daily use",
        description:
          "A training app for an amateur MMA fight camp. Open it, see what's next, do it, check it off. It plans each day around a fixed fight date.",
        features: ["Daily plan and checklists", "Weekly training calendar", "Reminders", "Installs to a phone home screen", "Works offline"],
        image: "/redeem/fight-camp.webp",
        imageAlt: "Three Fight Camp screens: today's plan with a countdown to fight night, the training routine list, and the weekly calendar",
      },
    ],
  },
]
