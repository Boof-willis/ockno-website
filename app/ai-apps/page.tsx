import type { Metadata } from "next";
import LegalShell, { H2, H3, P, UL, A } from "@/components/LegalShell";

/* The public documentation for Ockno's MCP connector (Claude's connector directory asks for one).
   Keep it in step with the app's Settings > Account > Connected Apps panel (ockno-app
   components/account/ConnectedAppsPanel.tsx) and with what the API offers (ockno-api utils/mcp). */

export const metadata: Metadata = {
  title: "Ockno in Claude and other AI apps | Ockno",
  description:
    "Connect Ockno to Claude, ChatGPT, Cursor, Claude Code or Antigravity: what an AI app can read and do in Ockno, what it can't do, how to connect, and how to disconnect.",
  alternates: { canonical: "/ai-apps" },
};

/* The address a person adds by hand. It offers every permission on this page, creating included.
   The connector an AI app's own directory lists is on a host of its own and can't create. */
const MCP_URL = "https://api.ockno.com/mcp";
const EMAIL = "hello@ockno.com";

function Address() {
  return (
    <pre className="mt-3 mb-4 overflow-x-auto rounded-lg border border-border bg-foreground/[0.04] px-4 py-3 font-mono text-sm text-foreground">
      {MCP_URL}
    </pre>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <pre className="mt-3 mb-4 overflow-x-auto whitespace-pre rounded-lg border border-border bg-foreground/[0.04] px-4 py-3 font-mono text-sm text-foreground">
      {children}
    </pre>
  );
}

function OL({ children, start }: { children: React.ReactNode; start?: number }) {
  return <ol start={start} className="list-decimal list-inside space-y-2 text-muted-foreground ml-4">{children}</ol>;
}

export default function AiApps() {
  return (
    <LegalShell title="Ockno in Claude and other AI apps">
      <section>
        <P>
          Connect Ockno to the AI app you already use, and ask it about your
          business in your own words. It reads your Ockno the way you see it:
          your leads and pipeline, your follow-up, your ads, your website, your
          reviews and your numbers. You can also let the app work in Ockno: edit
          video ads, build forms, write automations, draft ads, update contacts
          and tasks, answer messages, write documents, add files, set up your
          email domain and phone number, and create images, video and audio. You
          choose each permission when you connect.
        </P>
        <P className="mt-4">
          The connection works with any app that supports remote MCP servers,
          including Claude, ChatGPT, Cursor, Claude Code and Antigravity.
          Ockno&apos;s address for AI apps is:
        </P>
        <Address />
      </section>

      <section>
        <H2>What it can read</H2>
        <P className="mb-4">
          Everything below is read live from Ockno and from the accounts you
          connected to it, for the businesses your Ockno account can see, and
          nothing more:
        </P>
        <UL>
          <li>An overview of a business: its last 30 days, open tasks, what is connected and what to set up next</li>
          <li>Leads and contacts, opportunities and the pipeline stage each one is on</li>
          <li>Tasks, calendar bookings and booking pages</li>
          <li>Follow-up automations and what each step did for each person</li>
          <li>Reporting: leads, bookings, revenue and ad spend, and A/B test results</li>
          <li>Google and Meta ad performance, keywords, search terms and Local Services leads</li>
          <li>Websites and landing pages, website traffic and Google Search performance</li>
          <li>Google reviews, Business Profile posts and photos, and social posts</li>
          <li>Store sales, buyers, products, discounts and invoices</li>
          <li>Documents, sheets and the media library</li>
          <li>What Ockno knows about the business: its offer, customers, pricing and competitors</li>
        </UL>
      </section>

      <section>
        <H2>What it can do in the Studio</H2>
        <P className="mb-4">
          Working in the Studio is a separate permission you choose when you
          connect, and you can leave it off. With it, the app can:
        </P>
        <UL>
          <li>Look at the footage in your media library and at a cut as it will export</li>
          <li>Start a video project, or copy one to make a variation</li>
          <li>Edit a cut: order and trim clips, add captions and graphics, tighten pauses, cut to the music</li>
          <li>Add files to a project, and put files and notes on the project&apos;s plan board</li>
          <li>Export a finished video to your media library</li>
        </UL>
        <P className="mt-4">
          Every edit to a cut is listed under Changes in that project&apos;s
          editor, marked with the app that made the edit, and you can put the
          project back to how the project was before any edit. A change to a
          project&apos;s files or plan board is not listed under Changes.
        </P>
      </section>

      <section>
        <H2>What it can do with forms</H2>
        <P className="mb-4">
          Building forms is another separate permission you choose when you
          connect. With it, the app can:
        </P>
        <UL>
          <li>Build a lead form in your brand&apos;s style and give you the snippet to put it on your website</li>
          <li>Tell you what to add to a form already on your website so its submissions reach Ockno, while the form keeps working as it does now</li>
          <li>Have each submission emailed to you or your team, with the person&apos;s answers</li>
        </UL>
        <P className="mt-4">
          It emails only your own team or an address at your own domain, and
          never the person who filled in the form. Each submission is also saved
          as a contact in Ockno. The form shows under Forms and the email under
          Automations, where you can change, turn off or delete either.
        </P>
      </section>

      <section>
        <H2>What it can do with automations</H2>
        <P className="mb-4">
          Building automations is another separate permission you choose when
          you connect. With it, the app can:
        </P>
        <UL>
          <li>Write a follow-up automation: what starts it, and the emails, texts and other steps that follow</li>
          <li>Change an automation, such as its wording, its timing or who gets an alert</li>
          <li>Turn an automation off</li>
        </UL>
        <P className="mt-4">
          An automation the app writes is saved switched off. You read it in
          Ockno and turn it on yourself, so nothing reaches your contacts until
          you say so. The one kind it can turn on is an alert to your own team,
          such as an email to you when a lead comes in. An automation that is
          already running and messages your contacts can&apos;t be changed by
          the app while it runs: it has to be turned off first, and you turn
          it back on. Each change is listed in the automation&apos;s history
          with the app&apos;s name.
        </P>
      </section>

      <section>
        <H2>What it can do with your email domain, phone numbers and texting registration</H2>
        <P className="mb-4">
          Setting up your email domain, phone numbers and texting registration
          is another separate permission you choose when you connect. With this
          permission, the app can:
        </P>
        <UL>
          <li>Add the domain your business sends email from</li>
          <li>Give you the DNS records to create at your domain&apos;s provider, and check whether the domain is verified</li>
          <li>Search for a phone number and propose it</li>
          <li>Fill in the registration US mobile carriers require before a business can text</li>
          <li>Ask you to review the registration</li>
        </UL>
        <P className="mt-4">
          The app can&apos;t create the DNS records or remove a domain, and
          nothing is sent from the domain until you create the records and the
          domain is verified. The app can&apos;t buy a phone number or submit
          the registration. You do both on the Phone Numbers page in Ockno,
          where you see the price first.
        </P>
      </section>

      <section>
        <H2>What it can do with what Ockno knows</H2>
        <P className="mb-4">
          Ockno keeps what it knows about your business in one place, the
          Brain, and uses those facts in everything it writes for you. Adding
          to the Brain is another separate permission you choose when you
          connect. With it, the app can:
        </P>
        <UL>
          <li>Go through what Ockno knows with you: every fact, which facts may be out of date, and what is missing</li>
          <li>Add something you tell it about your business, as a note</li>
          <li>Suggest a change to a fact that is already there</li>
        </UL>
        <P className="mt-4">
          A note is not yet one of your facts. Ockno reads a note as a hint,
          your website&apos;s chat never repeats a note to visitors, and the
          note waits on the Brain page until you keep or dismiss it. A
          suggested change leaves the fact exactly as it is until you accept
          the change, also on the Brain page. The app can&apos;t keep a note
          for you, delete a fact, or choose which facts your website visitors
          are told.
        </P>
      </section>

      <section>
        <H2>What it can do with ads</H2>
        <P className="mb-4">
          Working on ads is another separate permission you choose when you
          connect. With the ads permission, the app can:
        </P>
        <UL>
          <li>Draft a Meta or Google campaign in Ockno: the audience, budget, ads and keywords</li>
          <li>Check a draft for gaps, and ask Meta or Google whether the draft would be accepted</li>
          <li>Ask you to review a draft</li>
          <li>Propose a change to a running campaign: the budget, audience, ads or keywords, or turning the campaign on</li>
          <li>Pause a campaign</li>
        </UL>
        <P className="mt-4">
          A draft is built in your ad account only after you approve the build
          in Ockno, and a campaign Ockno builds starts paused. A proposed
          change waits under Waiting for your approval on the Campaigns tab,
          and nothing changes in your ad account until you approve the change.
          Pausing is the one thing the app does at once, because pausing only
          stops spending.
        </P>
      </section>

      <section>
        <H2>What it can do with contacts, opportunities and tasks</H2>
        <P className="mb-4">
          Updating contacts, opportunities and tasks is another separate
          permission you choose when you connect. With the contacts permission,
          the app can:
        </P>
        <UL>
          <li>Add a contact, and change a contact&apos;s details and custom fields</li>
          <li>Add a note to a contact&apos;s timeline</li>
          <li>Add an opportunity for a contact, move an opportunity to another stage, and mark an opportunity won or lost</li>
          <li>Add a task, change a task, assign a task to a teammate, and mark a task done</li>
        </UL>
        <P className="mt-4">
          These changes are saved at once, with no approval step in Ockno.
          Ockno responds the same way Ockno responds when you make the change
          yourself: an automation that is on can start and message the contact,
          and a stage connected to an ad platform reports the stage&apos;s
          conversion. The app can&apos;t undo a reported conversion. A contact
          the app adds shows the app&apos;s name as the contact&apos;s source.
          The app can&apos;t delete a contact, an opportunity or a task, and
          can&apos;t change a contact&apos;s tags.
        </P>
      </section>

      <section>
        <H2>What it can do with new events</H2>
        <P className="mb-4">
          Checking for new events is another separate permission you choose when
          you connect. With this permission, the app can:
        </P>
        <UL>
          <li>Set up a doorbell for a business, which holds the kinds of event you ask for, such as a new contact, a missed call, a booking or a payment</li>
          <li>Read the events that came in since the app last checked</li>
          <li>Change which events the doorbell holds, or remove the doorbell</li>
        </UL>
        <P className="mt-4">
          Ockno can&apos;t start the app when something happens. The app checks
          the doorbell when you ask, or on a schedule if your AI app can run
          one. An event for a text or direct message says who wrote and when,
          without the words of the message. Events wait for up to 30 days. You
          can see and remove a doorbell in Connected Apps or on the Webhooks
          page in Ockno.
        </P>
      </section>

      <section>
        <H2>What it can do in your Inbox</H2>
        <P className="mb-4">
          Reading, drafting and sending messages from your Inbox is another
          separate permission you choose when you connect. With this permission,
          the app can:
        </P>
        <UL>
          <li>Read your conversations with contacts: texts, emails, website chats, Messenger, Instagram and WhatsApp</li>
          <li>Write a reply, or a new text or email to a contact, and save the message as a draft</li>
          <li>Change or discard a draft the app wrote</li>
          <li>Send a draft the app wrote</li>
        </UL>
        <P className="mt-4">
          A draft waits in the conversation in your Inbox, where you can read
          it, change it, send it or discard it. A message the app sends goes out
          as if you had sent it from Ockno. The same rules apply: a contact who
          opted out of texts isn&apos;t texted, and Messenger, Instagram and
          WhatsApp take a reply only within 24 hours of the person&apos;s last
          message. The app sends each draft to one person and can send up to 20
          an hour for each business. The app can&apos;t open photos or files in
          a conversation.
        </P>
      </section>

      <section>
        <H2>What it can do with documents</H2>
        <P className="mb-4">
          Reading, drafting and sending documents for signature is another
          separate permission you choose when you connect. With this permission,
          the app can:
        </P>
        <UL>
          <li>Read the full text of a document</li>
          <li>Write a quote, proposal, contract or template as a draft, or copy a document into a new draft</li>
          <li>Turn a PDF from your Files library into a draft, and place the signature and date fields on its pages</li>
          <li>Change a draft, including one you wrote</li>
          <li>Send a document the app wrote to its signers, and remind signers who haven&apos;t signed</li>
        </UL>
        <P className="mt-4">
          A draft the app writes waits on the Documents page, marked with the
          app&apos;s name. A document the app sends goes out as if you had sent
          it from Ockno, and is locked once it is sent. A document that bills
          the customer when it is signed is sent only by you, so you see the
          amount first. A template is used only after you mark the template
          ready. The app can&apos;t delete or void a document.
        </P>
      </section>

      <section>
        <H2>What it can do with files</H2>
        <P className="mb-4">
          Adding files is another separate permission you choose when you
          connect. With this permission, the app can:
        </P>
        <UL>
          <li>Save something the app wrote, such as a brief, a list or a table, as a file</li>
          <li>Add a file from a public web link</li>
          <li>Add a file you give the app, if your AI app can upload files</li>
        </UL>
        <P className="mt-4">
          Files go to your Files library, the same as files you upload
          yourself. The library takes images, video, audio, PDFs and text
          files. A web link has to open the file itself, without a sign-in. The
          app can&apos;t delete, rename or move files.
        </P>
      </section>

      <section>
        <H2>What it can create</H2>
        <P className="mb-4">
          Creating is another separate permission you choose when you connect.
          With it, the app can use Ockno&apos;s AI to:
        </P>
        <UL>
          <li>Make images for your ads, and the other shapes each ad placement needs</li>
          <li>Make video clips, from a description or from one of your images</li>
          <li>Record a voice-over, and make music and sound effects</li>
          <li>Write a video project&apos;s brief, start a new video ad to replace a losing ad, and reorder a storyboard&apos;s shots</li>
          <li>Plan a whole video ad and build it in steps you review</li>
          <li>Use a clone of a person&apos;s face and voice, once that person has recorded their consent</li>
        </UL>
        <P className="mt-4">
          Creating spends your AI credits, the same as creating in Ockno. In
          Ockno, a screen shows you the price before each creation. A connected
          app has no such screen, so ticking this permission is your go-ahead:
          Ockno tells the app to say the price and ask you first, and the app
          can look up the price before it creates anything. When your
          plan&apos;s AI credits are used up, Ockno refuses to create more.
          Everything an app creates is saved in your media library and marked
          as made with AI.
        </P>
        <P className="mt-4">
          Ockno added from an AI app&apos;s own list of connectors can&apos;t
          create. To let an app create, add Ockno yourself with the address on
          this page.
        </P>
      </section>

      <section>
        <H2>What it can&apos;t do</H2>
        <UL>
          <li>Message your contacts, unless you allow the Inbox or documents permission</li>
          <li>Turn on an automation that messages your contacts. An automation you turned on still runs when the app adds or updates a contact.</li>
          <li>Change your website, or publish anything on it</li>
          <li>Modify campaigns in your ad accounts without your approval in Ockno, except pausing campaigns</li>
          <li>Delete contacts, opportunities, tasks, documents or files</li>
          <li>Change a pipeline&apos;s stages, pages or settings</li>
          <li>Connect or disconnect accounts</li>
          <li>Spend anything but your AI credits, texts or emails unless you approve the charge in Ockno</li>
        </UL>
        <P className="mt-4">
          When you ask for one of these, the app tells you how to do it and
          gives you a link to the right page in Ockno.
        </P>
      </section>

      <section>
        <H2>Connect</H2>
        <P className="mb-2">
          You need an Ockno account. Connecting signs you in to Ockno and shows
          you what the app is asking for before you allow it.
        </P>

        <H3>Claude</H3>
        <OL>
          <li>In Claude, open Settings, then Connectors.</li>
          <li>
            Choose Add custom connector, name it Ockno and paste the address
            above.
          </li>
          <li>Choose Connect, sign in to Ockno and pick what Claude may do.</li>
        </OL>

        <H3>ChatGPT</H3>
        <OL>
          <li>In ChatGPT, open Settings, then Apps, then Advanced settings, and turn on Developer mode.</li>
          <li>Back in Apps, choose Create, name it Ockno, paste the address above and choose OAuth.</li>
          <li>Sign in to Ockno and pick what ChatGPT may do.</li>
        </OL>
        <P className="mt-2">Developer mode is not on every ChatGPT plan.</P>

        <H3>Claude Code</H3>
        <P>Run this in your terminal, then run /mcp in Claude Code, choose Ockno and sign in.</P>
        <Code>{`claude mcp add --transport http ockno ${MCP_URL}`}</Code>

        <H3>Cursor</H3>
        <P>
          In Ockno, open Settings, then Account, then Connected Apps, choose
          Cursor and then Add to Cursor. Or add the address above as a remote
          MCP server in Cursor&apos;s MCP settings.
        </P>

        <H3>Antigravity</H3>
        <OL>
          <li>In Antigravity, open MCP Servers, choose Manage MCP Servers, then View raw config.</li>
          <li>Add this inside mcpServers and save.</li>
        </OL>
        <Code>{`"ockno": {\n  "serverUrl": "${MCP_URL}"\n}`}</Code>
        <OL start={3}>
          <li>Choose Authenticate next to Ockno, sign in to Ockno and allow it.</li>
          <li>If Antigravity asks for a code, copy the one shown after you allow it and paste it there.</li>
        </OL>
      </section>

      <section>
        <H2>Things to ask</H2>
        <UL>
          <li>How did my business do in the last 30 days?</li>
          <li>Which leads came in this week, and where did they come from?</li>
          <li>Why didn&apos;t Jane get the follow-up text?</li>
          <li>Which Google search terms cost the most without bringing a lead?</li>
          <li>What are people saying in my latest Google reviews?</li>
          <li>Tighten the pauses in my newest video ad, add captions and export it.</li>
          <li>Build a contact form for my website and email me every inquiry.</li>
          <li>Write a follow-up that texts a new lead after five minutes, for me to check and turn on.</li>
          <li>Draft a Meta campaign for my spring offer, for me to review.</li>
        </UL>
      </section>

      <section>
        <H2>Several businesses</H2>
        <P>
          If your Ockno account manages more than one business, the app sees
          each one you can see in Ockno and asks which you mean. Links it gives
          you open Ockno on that business.
        </P>
      </section>

      <section>
        <H2>Slow requests</H2>
        <P>
          Looking at large video files or at a long cut can take a minute or
          more the first time. When a request takes longer than the app will
          wait, Ockno keeps working on it and tells the app to ask again; the
          second ask returns the result without starting the work over.
        </P>
      </section>

      <section>
        <H2>See and disconnect apps</H2>
        <P>
          In Ockno, open Settings, then Account, then Connected Apps. It lists
          every app you connected, what you allowed it, when you connected it
          and when it last used Ockno. Disconnect ends the connection at once:
          the app&apos;s next request is refused. You can also remove Ockno in
          the app itself.
        </P>
        <P className="mt-4">
          To change what an app may do, connect the app again and choose again.
        </P>
      </section>

      <section>
        <H2>Your data</H2>
        <P>
          Ockno sends the app only the answers to what it asks for. What the app
          does with them is covered by that app&apos;s own privacy policy. Our{" "}
          <A href="/privacy-policy#connected-ai-apps">Privacy Policy</A> explains
          what Ockno keeps about each connection.
        </P>
      </section>

      <section>
        <H2>Help</H2>
        <P>
          Email <A href={`mailto:${EMAIL}`}>{EMAIL}</A> and tell us which app
          you are connecting and what you see.
        </P>
      </section>
    </LegalShell>
  );
}
