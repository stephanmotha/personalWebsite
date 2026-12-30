export const experiences = [
  { company: "Salesforce", title: "Associate Member of Technical Staff", location: "San Francisco", dates: "July 2025 - Present", logo: "/pics/Salesforce.com_logo.svg.webp", bullets: [<>Built a configurable, <strong>event-driven notification pipeline</strong> connecting Salesforce events to Microsoft Teams
via an internal <strong>distributed messaging system</strong> for asynchronous activity feed delivery; implemented retry
logic and error handling and drove the feature’s <strong>GA</strong> effort.</>, <>Led the <strong>0-to-1 integration</strong> of Salesforce agents with Microsoft Teams, orchestrating message flows from
the Microsoft Teams <strong>SDK</strong> through an <strong>Azure Bot</strong> and backend middleware to Salesforce agent APIs,
enabling conversational querying and updates across 300+ pilot organizations.</>, <>Architected <strong>Java</strong> and <strong>Node.js</strong> authentication flows to validate SSO tokens and establish authenticated
sessions, enabling secure access to Salesforce data.</>] },
  { company: "Salesforce", title: "Software Engineer Intern", location: "San Francisco", dates: "May 2024 - August 2024", logo: "/pics/Salesforce.com_logo.svg.webp", bullets: [<>Re-engineered a standardized <strong>Elixir</strong> <a href="https://buildpacks.io/" target="_blank" rel="noreferrer"><em>Cloud Native Buildpack</em></a> in <strong>Rust</strong> using <strong>libcnb</strong>, automating runtime installation and dependency caching to reduce average container build times by approximately <strong>17%</strong> for a Heroku-to-AWS migration</>] },
  { company: "Salesforce", title: "Software Engineer Intern", location: "Indianapolis", dates: "May 2023 - August 2023", logo: "/pics/Salesforce.com_logo.svg.webp", bullets: [<>Built an internal <strong>Elixir</strong> observability dashboard aggregating <strong>AWS</strong> infrastructure and API health metrics across cloud-hosted development environments for a web-based IDE, improving issue diagnosis and supporting a <strong>99.5%</strong> uptime <strong>SLA</strong></>] },
  { company: "HubSpot", title: "Software Engineer Intern", location: "Cambridge", dates: "August 2022 - December 2022", logo: "/pics/d620754d0b032b911e230b5e4ed70afb.jpg", bullets: [<>Developed a <strong>React</strong> and <strong>TypeScript</strong> <a href="https://knowledge.hubspot.com/settings/manage-user-preferences-with-user-groups" target="_blank" rel="noreferrer"><em>user presets</em></a> dashboard adopted by <strong>49%</strong> of customers within one month of release; built reusable paginated dropdowns, implemented preset cloning, and optimized frontend latency through asynchronous data fetching</>] },
  { company: "PagerDuty", title: "Software Engineer Intern", location: "Toronto", dates: "May 2022 - August 2022", logo: "/pics/pagerduty.png", bullets: [<>Spearheaded development of <strong>Ember.js</strong> modals guiding customers to enable <a href="https://support.pagerduty.com/docs/intelligent-alert-grouping#flexible-time-window" target="_blank" rel="noreferrer"><em>Intelligent Alert Grouping</em></a> if licensed or start a trial, contributing to <strong>68%</strong> year-over-year growth in active <a href="https://support.pagerduty.com/docs/event-intelligence" target="_blank" rel="noreferrer"><em>Event Intelligence</em></a> trials</>] },
  { company: "University of Toronto", title: "Mathematics Teaching Assistant", location: "Toronto", dates: "September 2021 - December 2021", logo: "/pics/images.png", bullets: [<>Organized and led weekly tutorials for <strong>70+</strong> students to strengthen understanding of course concepts</>, <>Graded course work and held office hours to address misconceptions and concerns about course content</>] },
  { company: "CAP Lab", title: "Machine Learning Researcher", location: "Toronto", dates: "May 2021 - August 2021", logo: "/pics/cap_lab.png", bullets: [<>Collaborated on a neural network framework to simulate language processing in <strong>Python</strong>, reducing source code by approximately 4.5 times from a previous <a href="https://ni.cmu.edu/~plaut/Lens/Manual/index.html" target="_blank" rel="noreferrer"><strong>C</strong> implementation</a></>, <>Used <strong>NumPy</strong> to vectorize matrix computations and developed a <strong>CI/CD</strong> pipeline to assess framework accuracy</>] },
  // { company: "University of Toronto", title: "Full-Stack Web Developer", dates: "September 2020 - April 2021", logo: "/pics/images.png", bullets: [<>Developed a web application using <strong>React</strong> and <strong>PHP</strong> to transfer program details into a brochure format</>, <>Deployed a custom LCD Display application using <strong>React</strong>, <strong>TypeScript</strong>, and <strong>Firebase</strong> across department waiting rooms</>] },
];

export const projects = [
  {
    title: "PyLens",
    image: "/pics/pylens2.png",
    text: (
      <>
        Contributed to an open-source{" "}
        <a
          href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7439241"
          target="_blank"
          rel="noreferrer"
        >
          neural network simulator
        </a>, using NumPy to optimize feedforward and
        backpropagation algorithms through vectorized matrix computations, reducing source code size by 4.5x.
      </>
    ),
    repository: "https://github.com/blairarmstrong/PyLensPublic",
  },
  { title: "Instagram Stats Bot", image: "/pics/ig.jpg", text: "Used Python, Selenium, and browser automation to gather profile statistics and notify users." },
  { title: "Beats Web Scraper", image: "/pics/beats2.jpg", text: "Extracted Beats headphone prices with Python and Beautiful Soup, saving prices to CSV and emailing notifications when prices dropped." },
  // { title: "Personal Website", image: "/pics/website.jpg", text: "A responsive and interactive personal website built with HTML, CSS, Bootstrap, and jQuery.", height: "470px" },
  { title: "Two-Player Racing Game", image: "/pics/racing.jpg", text: "A two-player browser racing game created with p5.js, moving obstacles, and easy-to-use controls." },
  { title: "iSocial", image: "/pics/chrome.jpg", text: "A Chrome extension that gathers popular social media platforms in one place and supports customization and dark mode." },
  { title: "Hangman Game", image: "/pics/hangman.jpg", text: "A Java GUI rendition of Hangman with themes and scores saved for future users." },
  { title: "Pico Bot", image: "/pics/discord-logo.jpg", text: "A Discord bot built with Node.js and discord.js for polls, lotteries, timers, math problems, and message management." },
];
