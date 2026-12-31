/* What the /mcp page says. Every line here is a fact about Ockno's connector for AI apps: keep it
   in step with /ai-apps (the full write-up), with the app's Settings > Account > Connected Apps
   panel (ockno-app components/account/ConnectedAppsPanel.tsx) and with what the API offers
   (ockno-api utils/mcp). */

/** The address a person adds by hand. It offers every permission on the page, creating included. */
export const MCP_URL = "https://api.ockno.com/mcp";

export type AppKey = "claude" | "chatgpt" | "claude-code" | "cursor" | "antigravity";

export type Step = {
  title: string;
  detail: string;
  /** Show Ockno's address under the step, with a copy button. */
  address?: boolean;
  /** A command or a config entry to copy. */
  code?: string;
};

export type AiApp = {
  key: AppKey;
  label: string;
  steps: Step[];
  /** A link that opens the app with Ockno ready to add. */
  add?: { label: string; href: string };
  /** A link that opens a new chat in the app with a prompt typed in. */
  tryUrl?: (prompt: string) => string;
  /** A silent screen recording of the steps, made with scripts/build-mcp-video.sh. */
  video?: { src: string; poster: string; label: string };
};

/* Claude's own link for adding a custom connector with its name and address filled in. */
const CLAUDE_ADD = `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Ockno&connectorUrl=${encodeURIComponent(MCP_URL)}`;

/* Cursor's install link: the server's name and its mcp.json entry, base64
   (cursor.com/docs/mcp/install-links). The same link the Ockno app gives. */
const CURSOR_ADD = `cursor://anysphere.cursor-deeplink/mcp/install?name=Ockno&config=${encodeURIComponent(
  btoa(JSON.stringify({ url: MCP_URL })),
)}`;

const SIGN_IN = (app: string): Step => ({
  title: "Sign in and choose",
  detail: `Sign in to Ockno and pick what ${app} may do.`,
});

export const APPS: AiApp[] = [
  {
    key: "claude",
    label: "Claude",
    steps: [
      { title: "Open Connectors in Claude", detail: "In Claude, open Settings, then Connectors." },
      {
        title: "Add a custom connector",
        detail: "Choose Add custom connector, name the connector Ockno and paste this address:",
        address: true,
      },
      { title: "Connect and choose", detail: "Choose Connect, sign in to Ockno and pick what Claude may do." },
    ],
    add: { label: "Add Ockno to Claude", href: CLAUDE_ADD },
    tryUrl: (prompt) => `https://claude.ai/new?q=${encodeURIComponent(prompt)}`,
    video: {
      src: "/videos/mcp/claude-connect.mp4",
      poster: "/videos/mcp/claude-connect-poster.webp",
      label: "Screen recording of Ockno being added to Claude as a custom connector",
    },
  },
  {
    key: "chatgpt",
    label: "ChatGPT",
    steps: [
      {
        title: "Turn on Developer mode",
        detail:
          "In ChatGPT, open Settings, then Apps, then Advanced settings, and turn on Developer mode. Developer mode is not on every ChatGPT plan.",
      },
      {
        title: "Create the app",
        detail: "Back in Apps, choose Create, name the app Ockno, choose OAuth and paste this address:",
        address: true,
      },
      SIGN_IN("ChatGPT"),
    ],
  },
  {
    key: "claude-code",
    label: "Claude Code",
    steps: [
      {
        title: "Run one command",
        detail: "Run this command in your terminal:",
        code: `claude mcp add --transport http ockno ${MCP_URL}`,
      },
      { title: "Open the MCP list", detail: "Run /mcp in Claude Code and choose Ockno." },
      SIGN_IN("Claude Code"),
    ],
  },
  {
    key: "cursor",
    label: "Cursor",
    steps: [
      {
        title: "Add Ockno to Cursor",
        detail: "Choose Add Ockno to Cursor below. Cursor opens and asks to install Ockno.",
      },
      {
        title: "Or add the address yourself",
        detail: "In Cursor's MCP settings, add this address as a remote MCP server:",
        address: true,
      },
      SIGN_IN("Cursor"),
    ],
    add: { label: "Add Ockno to Cursor", href: CURSOR_ADD },
  },
  {
    key: "antigravity",
    label: "Antigravity",
    steps: [
      {
        title: "Open the raw config",
        detail: "In Antigravity, open MCP Servers, choose Manage MCP Servers, then View raw config.",
      },
      {
        title: "Add Ockno",
        detail: "Add this entry inside mcpServers and save:",
        code: `"ockno": {\n  "serverUrl": "${MCP_URL}"\n}`,
      },
      {
        title: "Authenticate",
        detail:
          "Choose Authenticate next to Ockno, sign in to Ockno and pick what Antigravity may do. If Antigravity asks for a code, paste the code Ockno shows after you allow the connection.",
      },
    ],
  },
];

/** The choices on Ockno's connect screen, in the order the screen lists them. */
export const PERMISSIONS: { name: string; what: string }[] = [
  {
    name: "Read",
    what: "Read your workspaces, contacts, pipelines, campaigns, reports, media, documents, calendars, invoices and settings",
  },
  { name: "Studio", what: "Edit and export video ads in the Studio." },
  { name: "Forms", what: "Create forms and landing pages, and connect your existing forms." },
  { name: "Automations", what: "Create and modify automations, pipelines, and calendars." },
  { name: "Email and texting setup", what: "Set up your email domain, phone numbers, and texting registration." },
  { name: "Brain", what: "Add notes to the Brain and suggest changes." },
  { name: "Create", what: "Create images, video, and audio with your usage credits." },
  { name: "Ads", what: "Draft campaigns, propose changes to your ads, and pause campaigns." },
  { name: "Contacts", what: "Create and modify contacts, opportunities, tasks, and appointments." },
  { name: "New events", what: "Check for new events in your workspaces." },
  { name: "Inbox", what: "Read, draft, and send messages from your Inbox." },
  { name: "Documents", what: "Read, draft, and send documents for signature." },
  { name: "Files", what: "Add files to your Files library." },
];

export type Category = "Leads" | "Ads" | "Follow-up" | "Website" | "Video ads" | "Create" | "Brain";

export const CATEGORIES: { name: Category; icon: string }[] = [
  { name: "Leads", icon: "solar:users-group-two-rounded-linear" },
  { name: "Ads", icon: "solar:chart-2-linear" },
  { name: "Follow-up", icon: "solar:routing-2-linear" },
  { name: "Website", icon: "solar:global-linear" },
  { name: "Video ads", icon: "solar:magic-stick-3-linear" },
  { name: "Create", icon: "solar:palette-linear" },
  { name: "Brain", icon: "solar:brain-linear" },
];

/** Every prompt starts with this, so the AI app reaches for Ockno. */
export const PROMPT_LEAD = "Use Ockno.";

export const sayPrompt = (prompt: string) => `${PROMPT_LEAD} ${prompt}`;

/** The large examples, one per part of Ockno, each over a screenshot of that part. */
export const FEATURED: { tab: string; image: string; alt: string; title: string; prompt: string }[] = [
  {
    tab: "Numbers",
    image: "/images/insights.webp",
    alt: "Ockno's Insights page",
    title: "See how the month went",
    prompt: "How did my business do in the last 30 days?",
  },
  {
    tab: "Leads",
    image: "/images/pipelines.webp",
    alt: "Ockno's Pipelines page",
    title: "Find where leads came from",
    prompt: "Which leads came in this week, and where did each lead come from?",
  },
  {
    tab: "Ads",
    image: "/images/ads-manager.webp",
    alt: "Ockno's Ads Manager",
    title: "Find wasted ad spend",
    prompt: "Which Google search terms cost the most without bringing a lead?",
  },
  {
    tab: "Follow-up",
    image: "/images/automations.webp",
    alt: "Ockno's Automations page",
    title: "Write a follow-up",
    prompt: "Write a follow-up that texts a new lead after five minutes, for me to check and turn on.",
  },
  {
    tab: "Video ads",
    image: "/images/studio.webp",
    alt: "Ockno's Studio",
    title: "Edit a video ad",
    prompt: "Tighten the pauses in my newest video ad, add captions and export the video.",
  },
  {
    tab: "Brain",
    image: "/images/brain.webp",
    alt: "Ockno's Brain page",
    title: "Review what Ockno knows",
    prompt:
      "Go through what Ockno knows about my business with me. Tell me which facts look out of date and what is missing.",
  },
];

export const PROMPTS: { category: Category; title: string; prompt: string }[] = [
  { category: "Leads", title: "30-day check", prompt: "How did my business do in the last 30 days?" },
  {
    category: "Leads",
    title: "This week's leads",
    prompt: "Which leads came in this week, and where did each lead come from?",
  },
  { category: "Leads", title: "Open tasks", prompt: "Which tasks are open for my business, and which are overdue?" },
  {
    category: "Ads",
    title: "Wasted search terms",
    prompt: "Which Google search terms cost the most without bringing a lead?",
  },
  {
    category: "Ads",
    title: "Google and Meta side by side",
    prompt: "Compare my Google and Meta ads over the last 30 days: spend, leads and cost per lead.",
  },
  { category: "Follow-up", title: "Missed follow-up", prompt: "Why didn't Jane get the follow-up text?" },
  {
    category: "Follow-up",
    title: "New lead text",
    prompt: "Write a follow-up that texts a new lead after five minutes, for me to check and turn on.",
  },
  {
    category: "Follow-up",
    title: "Lead alert",
    prompt: "Set up an alert that emails me each time a new lead comes in, and turn the alert on.",
  },
  {
    category: "Website",
    title: "Contact form",
    prompt: "Build a contact form for my website and email me every inquiry.",
  },
  {
    category: "Website",
    title: "Search performance",
    prompt: "Which Google searches bring people to my website, and which pages do the searches land on?",
  },
  {
    category: "Website",
    title: "Latest reviews",
    prompt: "What are people saying in my latest Google reviews?",
  },
  {
    category: "Video ads",
    title: "Tighten and caption",
    prompt: "Tighten the pauses in my newest video ad, add captions and export the video.",
  },
  {
    category: "Video ads",
    title: "Cut to the beat",
    prompt: "Cut my newest video ad to the beat of the music, then export the video.",
  },
  {
    category: "Create",
    title: "Ad image",
    prompt:
      "Make a square ad image of a calm desk with a laptop and a mug in morning light. Tell me the price in AI credits before you make the image.",
  },
  {
    category: "Create",
    title: "Video clip",
    prompt:
      "Make a 5 second vertical clip of a calm desk in morning light with a slow push in. Tell me the price in AI credits first.",
  },
  {
    category: "Create",
    title: "Voice-over",
    prompt: "Write a 10 second voice-over for my main offer, show me the words, and record the voice-over once I say yes.",
  },
  {
    category: "Create",
    title: "Whole video ad",
    prompt: "Plan a 15 second video ad for my main offer. Show me the plan and the price before you build anything.",
  },
  {
    category: "Brain",
    title: "Review the Brain",
    prompt:
      "Go through what Ockno knows about my business with me. Tell me which facts look out of date and what is missing.",
  },
  {
    category: "Brain",
    title: "Add a note",
    prompt: "Add this to what Ockno knows about my business: we call new leads back the same day on weekdays.",
  },
];

/** What a connected app is refused, whatever was ticked. The same list as /ai-apps. */
export const CANNOT: string[] = [
  "Message your contacts, unless you allow the Inbox or documents permission",
  "Turn on an automation that messages your contacts. An automation you turned on still runs when the app adds or updates a contact.",
  "Change your website, or publish anything on the website",
  "Modify campaigns in your ad accounts without your approval in Ockno, except pausing campaigns",
  "Delete contacts, opportunities, tasks, documents or files",
  "Publish a calendar or a landing page",
  "Connect or disconnect accounts",
  "Spend anything but your AI credits, texts or emails unless you approve the charge in Ockno",
];

export const CONTROL: string[] = [
  "Every Studio change is listed in the project's editor with the app's name, and you can put the project back.",
  "An automation the app writes is saved switched off until you turn the automation on in Ockno.",
  "An ad change the app proposes waits on the Campaigns tab until you approve the change in Ockno.",
  "A phone number the app proposes waits on the Phone Numbers page until you approve the price. Only you can submit the texting registration.",
  "A document that bills the customer when it is signed is sent only by you.",
  "Creating spends your AI credits. Ockno tells the app to say the price and ask you first.",
  "Disconnecting an app in Ockno ends the connection at once.",
];
