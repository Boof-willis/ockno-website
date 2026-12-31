import type { Metadata } from "next";
import LegalShell, { H2, P, A } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Sub-processors | Ockno",
  description:
    "The third-party sub-processors Ockno uses to host and operate the service, what each one processes, and where.",
};

type Row = {
  name: string;
  purpose: string;
  data: string;
  location: string;
};

const INFRASTRUCTURE: Row[] = [
  {
    name: "Amazon Web Services",
    purpose: "Cloud hosting: application servers, database, file storage, content delivery, secrets management, and authentication. Sending and receiving email. Turning speech into text for calls, voicemails and media files, and for online meetings when Recall.ai can't",
    data: "All Customer Data",
    location: "United States (Oregon)",
  },
  {
    name: "Cloudflare",
    purpose: "DNS and TLS for customer custom domains on hosted pages",
    data: "Domain names and page traffic metadata",
    location: "Global edge network",
  },
  {
    name: "GitHub",
    purpose: "Storing a copy of the websites made in Ockno, in private repositories",
    data: "Website pages and files, the names of the website and the workspace, and tracking IDs",
    location: "United States and other countries where GitHub operates",
  },
];

const AI: Row[] = [
  {
    name: "Anthropic",
    purpose: "AI models that power the Ockno assistant and Ockno's other AI features, such as describing media, website chat, automations, and writing up and checking calls and meetings",
    data: "Questions sent to the assistant and the account context needed to answer them, images and stills from media files, website chats, customer reviews and messages, and transcripts of calls and meetings with the names of the business and the people on them",
    location: "United States",
  },
  {
    name: "OpenAI",
    purpose: "AI models that power the Ockno assistant and Ockno's other AI features, such as describing media, website chat, automations, and writing up and checking calls and meetings, and creating images",
    data: "Questions sent to the assistant and the account context needed to answer them, images and stills from media files, website chats, customer reviews and messages, and transcripts of calls and meetings with the names of the business and the people on them, and the pictures and prompts you choose to create images from",
    location: "United States",
  },
  {
    name: "Google",
    purpose: "AI models that power the Ockno assistant and Ockno's other AI features, such as describing media, website chat, automations, and writing up and checking calls and meetings",
    data: "Questions sent to the assistant and the account context needed to answer them, images and stills from media files, website chats, customer reviews and messages, and transcripts of calls and meetings with the names of the business and the people on them",
    location: "United States",
  },
  {
    name: "fal.ai",
    purpose: "Image, video, music, sound effect and voice-over generation, and turning speech into text when Amazon Web Services can't start transcribing a media file. fal.ai can pass the content to the company that makes the AI model used: Google, ByteDance, Kling, Alibaba, ElevenLabs, HeyGen or Ideogram",
    data: "Ad images, stills from your clips, prompts, scripts, voice-overs and brand assets you choose to generate from, and the sound of media files to transcribe",
    location: "United States",
  },
  {
    name: "HeyGen",
    purpose: "Making clones of a person's likeness and voice, and the clips and voice-overs made with a clone",
    data: "The videos and voice recordings a clone is made from, the clone's name, the person's recorded consent, and the scripts, voice-overs and directions for clips",
    location: "United States",
  },
  {
    name: "Amazon Web Services",
    purpose: "Search over the business knowledge saved in a workspace",
    data: "Text from the workspace's saved business knowledge and the searches run against it",
    location: "United States (Oregon)",
  },
];

const MESSAGING: Row[] = [
  {
    name: "Twilio",
    purpose: "Phone calls and call recording, SMS and MMS delivery, phone number provisioning, registering a business for texting, and verifying phone numbers a business or team member adds",
    data: "Phone numbers, contact names shown or spoken as a call rings, message content, call audio and voicemails, and the details a texting registration needs, including the name, job title, email address and phone number of a person at the business",
    location: "United States",
  },
  {
    name: "Recall.ai (Hyperdoc Inc.)",
    purpose: "Runs the Ockno Note Taker in online meetings: joins, records and transcribes",
    data: "Meeting links and start times, meeting sound and transcripts, the names of the people in a meeting and what each person does in the meeting, such as joining, speaking or turning on a camera, meeting titles and chat messages",
    location: "United States (Oregon)",
  },
  {
    name: "Expo",
    purpose: "Push notification delivery to the Ockno iPhone app",
    data: "Device push tokens and notification content",
    location: "United States",
  },
];

const OTHER: Row[] = [
  {
    name: "Stripe",
    purpose: "Subscription billing and payment processing",
    data: "Billing contact details and payment information",
    location: "United States",
  },
  {
    name: "DataForSEO",
    purpose: "Keyword research, web and Google Maps searches, Google listings and reviews, and website checks",
    data: "Keywords and searches, and the names, website addresses and Google listings of a business and its competitors",
    location: "Estonia, Germany and the United States",
  },
  {
    name: "ScrapeCreators",
    purpose: "Looking up ads in Meta's public Ad Library",
    data: "Competitor names and ad search words",
    location: "United States (company location)",
  },
  {
    name: "Google Maps and PageSpeed Insights",
    purpose: "Maps, finding places and addresses, and website speed checks",
    data: "Places and addresses in a business's service area, web addresses to check, and the IP address and browser of a person who opens a map",
    location: "Google's servers worldwide",
  },
];

function Table({ rows }: { rows: Row[] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm text-left">
        <thead className="bg-white/[0.03] text-muted-foreground text-xs uppercase tracking-wider">
          <tr>
            <th className="px-4 py-3 font-medium">Sub-processor</th>
            <th className="px-4 py-3 font-medium">Purpose</th>
            <th className="px-4 py-3 font-medium">Data processed</th>
            <th className="px-4 py-3 font-medium">Location</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r) => (
            <tr key={r.name} className="align-top">
              <td className="px-4 py-3 text-foreground font-medium whitespace-nowrap">{r.name}</td>
              <td className="px-4 py-3 text-muted-foreground">{r.purpose}</td>
              <td className="px-4 py-3 text-muted-foreground">{r.data}</td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{r.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SubProcessors() {
  return (
    <LegalShell title="Sub-processors" lastUpdated="December 31, 2026">
      <section>
        <H2>Overview</H2>
        <P>
          Ockno uses a small number of third-party service providers
          (&quot;sub-processors&quot;) to host and operate the Services. Each
          sub-processor is bound by written terms on how Customer Data may be
          used and protected. This page lists every sub-processor that may
          process Customer Data, what it processes, and where.
        </P>
        <P className="mt-4">
          Ockno&apos;s own production environment is hosted on Amazon Web
          Services in the United States (Oregon region). Customer Data is
          encrypted in transit and at rest. See our{" "}
          <A href="/privacy-policy">Privacy Policy</A> for how we collect, use,
          and retain information.
        </P>
      </section>

      <section>
        <H2>Infrastructure</H2>
        <Table rows={INFRASTRUCTURE} />
      </section>

      <section>
        <H2>AI models</H2>
        <P>
          The Ockno assistant answers questions and drafts content using large
          language models from the providers below. A request includes the
          question, the conversation it belongs to, and the parts of your account
          needed to answer it, such as campaign metrics or contact records you
          ask about. When a business has call transcribing on, Ockno can send
          the transcript of a call or meeting to Anthropic, OpenAI or Google to
          write notes and tasks, to correct who said what and, if no message was
          played or posted, to check that people were told about the recording.
          Anthropic, OpenAI, Google, and Amazon Web Services do not use data
          sent through their APIs to train their models.
        </P>
        <Table rows={AI} />
      </section>

      <section>
        <H2>Messaging</H2>
        <Table rows={MESSAGING} />
      </section>

      <section>
        <H2>Billing and data</H2>
        <Table rows={OTHER} />
      </section>

      <section>
        <H2>Connected services</H2>
        <P>
          Services you connect to Ockno yourself, such as Google Ads, Meta,
          Slack, GoHighLevel, Stripe, Square, Shopify, Calendly, Google
          Calendar, and YouTube, are not sub-processors. Data flows between Ockno and those
          services under your own account with that provider and only in the
          ways you configure. Disconnecting a service in Ockno stops that flow
          and deletes the stored access token immediately.
        </P>
      </section>

      <section>
        <H2>Changes to this list</H2>
        <P>
          We update this page before adding a new sub-processor or materially
          changing what an existing one processes. If you would like to be
          notified of changes, email us and we will add you to the notice list.
          If you object to a new sub-processor, you may terminate the affected
          Services under our Terms of Service.
        </P>
        <P className="mt-4">
          Questions about our sub-processors or data handling can be sent to{" "}
          <A href="mailto:hello@ockno.com">hello@ockno.com</A>.
        </P>
      </section>
    </LegalShell>
  );
}
