export const site = {
  url: "https://www.valentinradovich.com/",
  name: "Valentin Radovich",
  title: "Valentin Radovich | Software Engineer",
  description: "Personal site of Valentin Radovich, a software engineer from Argentina based in San Francisco. Read his notes on software, machine learning, and building products.",
  jobTitle: "Software Engineer",
  profiles: {
    github: "https://github.com/valenradovich",
    x: "https://x.com/radovichvalen",
  },
}

export function siteUrl(path: string) {
  return new URL(path, site.url).href
}

export const person = {
  "@type": "Person",
  "@id": siteUrl("/#valentin-radovich"),
  name: site.name,
  url: site.url,
}
