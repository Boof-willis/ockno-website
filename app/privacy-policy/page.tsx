import type { Metadata } from "next";
import LegalShell, { H2, H3, P, UL, A, ContactBox } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Privacy Policy | Ockno",
  description:
    "Privacy Policy for Ockno - How we collect, use, and protect your information.",
};

export default function PrivacyPolicy() {
  return (
    <LegalShell title="Privacy Policy" lastUpdated="December 31, 2026">
      <section>
        <H2>Introduction</H2>
        <P>
          Ockno (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) provides an
          AI-operated platform for paid acquisition and the lead lifecycle —
          including campaign management, funnels, CRM, automations, and offline
          conversion tracking and attribution — for service businesses and
          agencies. This Privacy Policy explains how we collect, use, disclose,
          and protect your information when you use our platform, website,
          iPhone app, and related services (collectively, the
          &quot;Services&quot;).
        </P>
        <P className="mt-4">
          By using our Services, you agree to the collection and use of
          information in accordance with this policy.
        </P>
      </section>

      <section>
        <H2>Information We Collect</H2>

        <H3>Information You Provide</H3>
        <UL>
          <li>
            <strong className="text-white">Account Information:</strong>{" "}Name,
            email address, company name, phone number, and billing information
            when you create an account or subscribe to our Services.
          </li>
          <li>
            <strong className="text-white">CRM Data:</strong>{" "}Contact records,
            lead information, and disposition data that you choose to sync from
            your connected CRM (such as GoHighLevel).
          </li>
          <li>
            <strong className="text-white">Calls and Meetings:</strong>{" "}
            Recordings, voicemails, transcripts, notes and tasks from a
            business&apos;s phone calls and online meetings, the title of an
            online meeting and the names of the people in the meeting, and the
            cell phone number a team member gives to take calls, to add the
            Ockno Note Taker to calls or to show as caller ID. See <A href="#calls-and-meetings">Calls and Online Meetings</A>{" "}
            below.
          </li>
          <li>
            <strong className="text-white">Time and Pay:</strong>{" "}
            If your business turns on time tracking, your team&apos;s clock-in
            and clock-out times, breaks, the jobs the time was spent on, notes,
            and changes to those times. Also your team&apos;s pay rates, weekly
            pay, pay adjustments and shares of tips.
          </li>
          <li>
            <strong className="text-white">Communications:</strong>{" "}Information
            you provide when contacting our support team or participating in
            surveys.
          </li>
        </UL>

        <H3>Information Collected Automatically</H3>
        <UL>
          <li>
            <strong className="text-white">Attribution Data:</strong>{" "}Google
            Click IDs (gclid), Facebook Click IDs (fbclid), UTM parameters,
            landing page URLs, referral sources, and campaign identifiers
            associated with your leads.
          </li>
          <li>
            <strong className="text-white">Usage Data:</strong>{" "}Log data, device
            information, browser type, IP address, pages visited, and features
            used within our platform.
          </li>
          <li>
            <strong className="text-white">Mobile Device Information:</strong>{" "}
            If you use the Ockno iPhone app and allow notifications, your
            device&apos;s push notification token, its name, and the app
            version. See <strong className="text-white">Ockno iPhone App</strong>{" "}
            below.
          </li>
          <li>
            <strong className="text-white">Cookies and Tracking:</strong>{" "}We use
            cookies and similar technologies to maintain sessions, remember
            preferences, and analyze platform usage. Our website uses Google
            Analytics 4, which sets cookies to measure page views, traffic
            sources, and how visitors move through the site. See{" "}
            <strong className="text-white">Website Analytics</strong>{" "}below.
          </li>
        </UL>

        <H3>Information from Third Parties</H3>
        <UL>
          <li>
            <strong className="text-white">Integrated Platforms:</strong>{" "}Data
            from CRMs, advertising platforms (Google Ads, Meta), Google
            Analytics, Google Search Console, Google Calendar, Google Drive,
            Google Sheets, YouTube, and other services you connect to Ockno. Our use of
            information received from Google APIs is described in the{" "}
            <strong className="text-white">Google API Services</strong>{" "}and{" "}
            <strong className="text-white">YouTube API Services</strong>{" "}
            sections below.
          </li>
          <li>
            <strong className="text-white">Service Providers:</strong>{" "}
            Information from payment processors and analytics providers.
          </li>
        </UL>
      </section>

      <section>
        <H2>How We Use Your Information</H2>
        <P className="mb-4">We use the information we collect to:</P>
        <UL>
          <li>Provide, operate, and maintain our Services</li>
          <li>
            Process and sync lead data between your CRM and advertising platforms
          </li>
          <li>
            Send offline conversion signals to Google Ads and Meta on your behalf
          </li>
          <li>
            Generate reports and analytics on lead performance and attribution
          </li>
          <li>Process payments and manage your subscription</li>
          <li>
            Communicate with you about updates, support, and promotional offers
          </li>
          <li>Improve and develop new features for our platform</li>
          <li>Detect, prevent, and address technical issues or fraud</li>
          <li>Comply with legal obligations</li>
        </UL>
      </section>

      <section>
        <H2>How We Share Your Information</H2>
        <P className="mb-4">
          We may share your information in the following circumstances:
        </P>
        <UL>
          <li>
            <strong className="text-white">With Advertising Platforms:</strong>{" "}
            We transmit conversion data (including attribution identifiers like
            gclid and fbclid) to Google Ads and Meta as directed by you to enable
            offline conversion tracking.
          </li>
          <li>
            <strong className="text-white">With Your Connected Services:</strong>{" "}
            Data flows between Ockno and your integrated CRM and advertising
            accounts based on your configuration.
          </li>
          <li>
            <strong className="text-white">With Service Providers:</strong>{" "}We
            work with third-party vendors for hosting, payment processing,
            analytics, and customer support who are bound by confidentiality
            obligations. Our{" "}
            <a
              href="/sub-processors"
              className="text-primary hover:text-primary-hover transition-colors underline underline-offset-2"
            >
              Sub-processors
            </a>{" "}
            page lists each one.
          </li>
          <li>
            <strong className="text-white">With AI Providers:</strong>{" "}
            When you use Ockno&apos;s AI features, your request and the parts of
            your account needed to answer the request are sent to our AI model
            providers: Anthropic, OpenAI, and Google for the assistant and
            Ockno&apos;s other AI features, OpenAI and fal.ai for images you ask
            Ockno to create, fal.ai for video, music, sound effects and
            voice-overs, HeyGen for clones you make and what you create with a
            clone, and Amazon Web Services for turning speech into text and for
            searching the business knowledge saved in your workspace. fal.ai
            also turns speech into text when Amazon Web Services can&apos;t
            start transcribing a media file. fal.ai can pass what Ockno sends to
            the company that makes the AI model used, such as Google, ByteDance,
            Kling, Alibaba, ElevenLabs or HeyGen. Ockno also sends some
            information to Anthropic, OpenAI or Google without a separate
            request from you: pictures and stills from videos you add, to
            describe the files; your customers&apos; reviews, to learn what
            customers say; and transcripts of calls and meetings. Anthropic,
            OpenAI, Google, and Amazon Web Services do not use data sent through
            their APIs to train their models.
          </li>
          <li>
            <strong className="text-white">With AI Apps You Connect:</strong>{" "}
            When you connect an AI app such as Claude or ChatGPT to Ockno, the
            app receives the answers to the requests the app makes on your
            behalf, and any calls you or your team set Ockno to send to the app. See{" "}
            <A href="#connected-ai-apps">Connected AI Apps</A> below.
          </li>
          <li>
            <strong className="text-white">With Communications Providers:</strong>{" "}
            Calls and texts you make or receive through Ockno are carried by
            Twilio, and email by Amazon Web Services. Twilio also records
            voicemails, and records calls when a call recording or call
            transcribing setting is on. Recall.ai joins, records and transcribes
            the online meetings the Ockno Note Taker goes to. Notifications to
            the Ockno iPhone app are delivered through Expo and Apple&apos;s
            push notification service.
          </li>
          <li>
            <strong className="text-white">For Legal Compliance:</strong>{" "}When
            required by law, legal process, or to protect our rights, safety, or
            property.
          </li>
          <li>
            <strong className="text-white">Business Transfers:</strong>{" "}In
            connection with a merger, acquisition, or sale of assets, your
            information may be transferred to the acquiring entity.
          </li>
          <li>
            <strong className="text-white">With Your Consent:</strong>{" "}We may
            share information for other purposes with your explicit consent.
          </li>
        </UL>
        <P className="mt-4 font-semibold">
          We do not sell your personal information to third parties.
        </P>
        <P className="mt-4 font-semibold">
          We do not sell or share your SMS opt-in data or personal information
          with third parties for marketing purposes. Mobile information and text
          messaging consent are not shared with third parties or affiliates for
          marketing or promotional purposes.
        </P>
      </section>

      <section id="google-api-services">
        <H2>Google API Services</H2>
        <P className="mb-4">
          Ockno connects to Google services only when you authorize a connection
          through Google sign-in (OAuth). Each connection requests only the
          permissions the feature you are enabling needs, and Google shows you
          those permissions before you approve them. The following applies to
          every Google connection:
        </P>
        <UL>
          <li>
            We store the OAuth tokens Google issues to us encrypted at rest and
            use them only to perform the actions described below on the account
            you connected
          </li>
          <li>
            We use information received from Google APIs only to provide and
            improve the features in Ockno that you and your team use. We do not
            sell that information or use it for our own advertising. We do not
            use information received from Google APIs, including Google
            Workspace APIs, to develop, improve or train generalized or
            non-personalized artificial intelligence or machine learning models
          </li>
          <li>
            We do not share information received from Google APIs with third
            parties, except the providers that host and process data for our
            platform under confidentiality obligations, Recall.ai for the Ockno
            Note Taker as described under Google Calendar below, the people and
            services you or your team choose to share the information with, such
            as a customer you invite or an AI app that you or a teammate
            connects, or where required by law
          </li>
          <li>
            Because Ockno is an AI-operated platform, information from these
            connections is sent to our AI processors, to produce the reports,
            recommendations, and content you ask for and for work Ockno starts
            by itself, such as describing a video you import. Anthropic, OpenAI
            or Google receives the information, depending on which
            company&apos;s AI model does the work. Amazon Web Services turns
            speech into text, and makes the business knowledge saved in your
            workspace searchable, including what Ockno saves from your Google
            Ads results and Google reviews. fal.ai or OpenAI receives a file you
            imported when you create images, video or music from the file,
            depending on the AI model you pick. fal.ai can pass the file to the
            company that makes the model, such as Google, ByteDance, Kling or
            Alibaba. fal.ai also receives the sound of a file when Amazon Web
            Services can&apos;t start transcribing the file. HeyGen receives a
            video or voice recording you imported when you make a clone from the
            file. For example, analyzing the performance of a connected Google
            Ads account, reading a video you imported from Drive so ad copy can
            reference what it shows, or reading rows from a spreadsheet you
            linked so a follow-up can reference them. Anthropic, OpenAI, Google
            and Amazon Web Services act on our instructions under agreements
            that prohibit training AI models on your data. fal.ai and HeyGen
            have confirmed to us in writing that what Ockno sends is not used to
            train AI models. We send only what a given task requires
          </li>
          <li>
            You can revoke Ockno&apos;s access at any time from your Google
            security settings (
            <A href="https://myaccount.google.com/permissions">
              https://myaccount.google.com/permissions
            </A>
            ) or by disconnecting the service inside Ockno. When a connection is
            disconnected or revoked, we delete the stored OAuth tokens for it
          </li>
        </UL>
        <P className="mt-4">
          Ockno&apos;s use and transfer to any other app of information received
          from Google APIs will adhere to the{" "}
          <A href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </A>
          , including the Limited Use requirements.
        </P>

        <H3>Sign in with Google</H3>
        <P>
          If you choose to sign in to Ockno with your Google account, Ockno
          receives your name, email address, profile picture, and Google account
          identifier. We use them only to create your Ockno account, sign you
          in, and show who is signed in. Signing in with Google does not give
          Ockno access to any other Google data. Each Google product below is a
          separate connection that you approve on its own, and each of those
          connections also reads the email address and name of the Google
          account you connect so you can tell which account is linked.
        </P>

        <H3>Google Ads</H3>
        <P className="mb-4">
          When you connect a Google Ads account, Ockno requests permission to
          see, edit, create, and delete Google Ads accounts and data. We use it
          to:
        </P>
        <UL>
          <li>
            Read the accounts you have access to, together with their campaigns,
            ad groups, ads, keywords, budgets, conversion actions, and
            performance metrics such as impressions, clicks, cost, and
            conversions
          </li>
          <li>
            Create, edit, pause, and remove campaigns, ad groups, ads, and
            conversion actions in your account when you, or the Ockno AI
            operator acting on your instructions, ask it to
          </li>
          <li>
            Store campaign identifiers and daily performance metrics so we can
            reconcile ad spend with the leads and revenue recorded in your CRM
            and show you attribution reporting
          </li>
          <li>
            Send offline conversion events (click identifiers, event time,
            conversion action, and value) back to your account so Google Ads can
            optimize toward the outcomes you care about
          </li>
        </UL>
        <P className="mt-4">
          For offline conversion uploads Ockno may also request permission to
          the Google Data Manager API. We use that permission solely to send
          conversion events to the Google Ads account you connected and to check
          the status of those uploads. We do not use it to read, import, or
          delete customer data in Google Analytics or Google Marketing Platform
          products.
        </P>

        <H3>Google Analytics and Google Search Console</H3>
        <P>
          When you connect Google Analytics or Google Search Console for SEO
          reporting, Ockno requests read-only access. We read the Analytics
          properties and Search Console sites you choose, along with their
          traffic, acquisition, and search performance reports (queries, pages,
          clicks, impressions, and average position), to show reporting and
          recommendations inside Ockno. We never modify your Analytics or Search
          Console configuration.
        </P>

        <H3>Google Calendar</H3>
        <P className="mb-4">
          When you connect Google Calendar, Ockno reads and saves your list of
          calendars. Ockno reads when you are busy, to offer open times and to
          show your team when you are busy. Ockno starts with every calendar you
          own, and you can change which calendars count. Open and busy times can
          be sent to an AI model when an AI assistant in Ockno looks for a time
          to book, and to an AI app that you or a teammate connects.
        </P>
        <P className="mb-4">
          If you turn on two-way sync, Ockno also creates, updates and cancels
          events on your Google Calendar for the appointments you host in Ockno,
          including their Google Meet links, and for the meetings, busy time and
          time off you add in Ockno, unless you choose to keep one only in
          Ockno. An appointment&apos;s event can include the customer&apos;s
          name, email address, phone number, notes and answers to your booking
          questions, the services booked and their prices, the address or
          meeting link, and the email addresses of the other people invited.
        </P>
        <P className="mb-4">
          For events that were not created through Ockno, Ockno never asks
          Google for the description, the place, or the names or email addresses
          of the other guests. Two features read more than when you are busy,
          and each one only after you agree in a window of its own:
        </P>
        <UL>
          <li>
            <strong className="text-white">Double booking:</strong>{" "}
            If you take appointments on a booking calendar in Ockno that has
            double booking turned on, Ockno reads when each of your events
            starts and ends and whether the event counts as busy. You can take
            your answer back in your Google Calendar settings in Ockno.
          </li>
          <li>
            <strong className="text-white">Show my Google events by name:</strong>{" "}
            Ockno also reads each event&apos;s name, start and end, whether the
            event is private, and your own reply to the invitation, to show the
            event on your Ockno calendar. Ockno does not save the names or send
            the names to an AI model. If you also turn on &quot;Show event
            titles to teammates&quot;, Ockno reads the names when a teammate
            opens the team&apos;s calendar as well, and your teammates see the
            names, except the names of private events.
          </li>
        </UL>
        <P className="mt-4 mb-4">
          Shortly before an online appointment that the Ockno Note Taker is set
          to join, Ockno checks with Google that the appointment&apos;s event is
          still on and when the event starts. If the appointment uses a Google
          Meet link that Ockno made on your Google Calendar, Ockno sends the
          link and the start time to Recall.ai, the company that runs the note
          taker, only after you agree in Ockno. The same goes for the start time
          of any online appointment that was moved in Google Calendar. If you
          paste the link yourself to record a meeting, Ockno sends the link for
          that meeting. You agree once for each business. Your agreement covers
          the online appointments you host in that business and every Google
          Meet link Ockno made on your Google Calendar for that business, also
          when somebody else sends a note taker to the link, until you withdraw
          your agreement in Ockno. See <A href="#calls-and-meetings">Calls and Online Meetings</A> below.
        </P>
        <P className="mb-4">
          When you disconnect the Google account your Ockno calendar uses, Ockno
          deletes the saved sign-in and the list of calendars for that account.
          If you switched from another Google account before, the sign-in and
          the list of calendars for the earlier account stay saved until you
          switch back and disconnect. Your appointments stay in Ockno with their
          Google Meet links, and events already on your Google Calendar stay
          there.
        </P>

        <H3>Google Drive</H3>
        <P>
          When you connect Google Drive, Ockno can only access files you
          individually select through the Google file picker and import them
          into your Ockno media library. We do not see, list, or access any
          other files in your Drive.
        </P>

        <H3>Google Sheets</H3>
        <P className="mb-4">
          When you connect Google Sheets, Ockno can only open spreadsheets you
          individually select through the Google file picker, plus any
          spreadsheet Ockno creates for you. We do not see, list, or access any
          other files in your Drive.
        </P>
        <P className="mb-4">
          Within those spreadsheets Ockno both reads and writes. It reads rows to
          create or update contacts in your CRM and to start the automations you
          configure, and it writes rows that your automations, your team, or the
          systems you connect send to it. It can also create new spreadsheets in
          your Drive at your request. Ockno never deletes a spreadsheet and never
          modifies a file you have not linked.
        </P>
        <P className="mb-4">
          If you enable an inbound link for a spreadsheet, anyone holding that
          link can add rows to that one sheet. You can disable or replace the
          link at any time.
        </P>
        <P>
          Disconnecting Google Sheets stops all reading and writing and deletes
          the stored credentials. Spreadsheets stay in your Drive exactly as they
          are, and contacts already imported remain in Ockno.
        </P>
      </section>

      <section id="youtube-api-services">
        <H2>YouTube API Services</H2>
        <P className="mb-4">
          Ockno uses YouTube API Services to let you upload video content from
          your Ockno media library to YouTube channels you own. When you connect
          a YouTube channel:
        </P>
        <UL>
          <li>
            We access and store your Google OAuth tokens (encrypted at rest) so
            we can perform uploads you request without asking you to sign in
            each time
          </li>
          <li>
            We access your channel&apos;s basic identifying information (channel
            ID and name) to confirm which channel you have connected
          </li>
          <li>
            We store the YouTube video IDs of videos uploaded through Ockno so
            they can be referenced in your advertising campaigns
          </li>
          <li>
            We do not access, collect, or store your YouTube viewing history,
            subscriptions, comments, or any content from other users&apos;
            channels
          </li>
          <li>
            We do not share data obtained through YouTube API Services with
            third parties, and we do not use it for advertising purposes of our
            own
          </li>
        </UL>
        <P className="mt-4">
          By connecting a YouTube channel you are also agreeing to the{" "}
          <A href="https://www.youtube.com/t/terms">
            YouTube Terms of Service
          </A>
          . Information obtained through YouTube API Services is handled in
          accordance with the{" "}
          <A href="https://policies.google.com/privacy">
            Google Privacy Policy
          </A>
          . You can revoke Ockno&apos;s access to your YouTube data at any time
          via your Google security settings (
          <A href="https://myaccount.google.com/permissions">
            https://myaccount.google.com/permissions
          </A>
          ). Upon revocation or disconnection of your channel, we delete the
          stored OAuth tokens associated with it.
        </P>
      </section>

      <section>
        <H2>Shopify</H2>
        <P className="mb-4">
          If you connect a Shopify store, Ockno reads store data through
          Shopify&apos;s API so your store can run on the same CRM and marketing
          tools as the rest of your business. When you connect a store:
        </P>
        <UL>
          <li>
            We receive and store your customers (name, email, phone, address,
            marketing consent), orders, checkouts, refunds, products and discount
            codes, and keep them current through Shopify webhooks
          </li>
          <li>
            We use that data to maintain contacts, attach purchases to them,
            recover abandoned checkouts by email or text where the customer has
            consented, measure which campaigns bring buyers, manage products and
            discount codes from Ockno, and build advertising audiences from
            buyers who have not opted out of data sharing
          </li>
          <li>
            If you enable Ockno&apos;s web pixel, we receive browsing and purchase
            events from your storefront and report them to the advertising
            platforms you connect, so purchases are counted once
          </li>
          <li>
            Store data is held on encrypted storage, transferred over TLS, and
            reachable only with authenticated access
          </li>
          <li>
            We honour Shopify&apos;s data requests: a customer&apos;s data is
            reported on request, deleted when Shopify asks us to redact it, and
            all of a store&apos;s data is deleted after the app is uninstalled
          </li>
          <li>
            We do not sell store data, and we do not use it to market to your
            customers on our own behalf
          </li>
        </UL>
        <P className="mt-4">
          You can disconnect your store at any time from Integrations in Ockno,
          or by removing the Ockno app in your Shopify admin; either stops the
          data flow and revokes Ockno&apos;s access.
        </P>
      </section>

      <section id="calls-and-meetings">
        <H2>Calls and Online Meetings</H2>
        <P className="mb-4">
          A business can use Ockno to record and transcribe its phone calls and
          online meetings, and to write notes and tasks from them. Call
          transcribing is off until an owner or admin of the business turns the
          setting on. Recordings, transcripts and notes contain information
          about everyone on the call, including people who do not use Ockno. In
          this section, &quot;call&quot; includes an online meeting, a team
          member is a person who uses Ockno for the business, and owners and
          admins include those of an agency that manages the business in Ockno.
        </P>
        <UL>
          <li>
            <strong className="text-white">What Ockno records:</strong>{" "}
            With call transcribing on, Ockno can record phone calls a team
            member makes or answers in Ockno or through the business&apos;s
            Ockno number, cell phone calls a team member adds the Ockno Note
            Taker to, and online meetings the note taker joins. Each team member
            chooses which of their own calls are transcribed. Ockno does not
            record any other cell phone call. Separately, a business can set an
            Ockno number to record its phone calls. Such a recording is called a
            number&apos;s own recording below, and goes on when a team member
            stops the transcribing. Callers can also leave voicemails, which
            Ockno saves and turns into text where possible.
          </li>
          <li>
            <strong className="text-white">Online meetings:</strong>{" "}
            Recall.ai (Hyperdoc Inc.) runs the note taker in Google Meet and
            Zoom. Ockno sends Recall.ai the meeting&apos;s link and, for an
            appointment booked in Ockno, the start time. The note taker joins as
            a participant, records the sound and not the video, and transcribes
            what is said. Recall.ai also receives the meeting&apos;s title and
            chat messages, the names of the people in the meeting, and what each
            person does there, such as joining, speaking or turning on a camera.
          </li>
          <li>
            <strong className="text-white">Telling people:</strong>{" "}
            Unless the business turns announcements off, Ockno plays a message
            on a phone call, and the note taker posts &quot;I&apos;m using Ockno
            to take notes.&quot; in a meeting&apos;s chat, where the meeting
            allows chat. The message for a number&apos;s own recording has a
            separate setting. The standard message on a call that may be
            transcribed says that the call may be recorded and transcribed, and
            a business can write its own. With the note taker, recording starts
            a few seconds before the message. A person who is connected to a
            phone call after the message has played does not hear the message,
            though Ockno counts everyone as told. The business is responsible
            for telling people that they are being recorded and for getting any
            consent the law requires.
          </li>
          <li>
            <strong className="text-white">When there was no message:</strong>{" "}
            AI looks in the transcript for a sign that the other people knew. If
            AI finds none, the transcript and the recording made for call
            transcribing stay closed until the team member confirms that the
            other people were told. Ockno deletes both after about 30 days if
            the team member does not confirm.
          </li>
          <li>
            <strong className="text-white">Who processes calls:</strong>{" "}
            Twilio carries and records phone calls and voicemails. Amazon Web
            Services stores all recordings, and turns phone calls and voicemails
            into text, and an online meeting only when Recall.ai can&apos;t.
            Ockno sends transcripts to Anthropic, OpenAI or Google to write
            notes and tasks, to correct who said what, and to check that people
            were told. With a transcript, Ockno can send the names of the
            business and the people on the call, the date, and open tasks with
            the same contacts. A team member can turn AI notes off. Ockno then
            sends a transcript only when there was no message, or when somebody
            who can open the call asks Ockno to write notes. Notes and tasks can
            be sent to these companies again when a team member asks
            Ockno&apos;s assistant about the contact.
          </li>
          <li>
            <strong className="text-white">Voices and names:</strong>{" "}
            When the note taker is on a phone call, or when Recall.ai can&apos;t
            transcribe an online meeting, Amazon Web Services tells the voices
            apart by sound and numbers each voice for that call only. AI
            suggests which voice is the team member&apos;s, and the team member
            can correct the choice and, on a phone call, match other voices to
            contacts. Ockno makes no voice profile of anyone from a call and
            does not compare voices between calls. Ockno compares names used in
            a call with the business&apos;s contacts and appointments, to
            suggest who the call was with.
          </li>
          <li>
            <strong className="text-white">Who can open a call:</strong>{" "}
            The team member whose call it was, the business&apos;s owners and
            admins, and team members the business allows to see everyone&apos;s
            calls. A team member can mark a call as private, if the business
            allows private calls. Only that team member can open a private call,
            or a note taker call until the team member says who the call was
            with. Tasks a team member adds from any other call can be read by
            everyone on the team who can see the business&apos;s tasks.
            Voicemails, and a number&apos;s own recordings except those of
            private calls, can be played by team members who can see the
            business&apos;s calls and by Ockno&apos;s support staff. Our support
            staff can open other recordings, transcripts and call notes only
            through the account of a person who can open the call and has
            support access turned on. Anyone who has a voicemail&apos;s web
            address can play the voicemail. The start of a voicemail&apos;s text
            is included in alerts to the team, by push notification, email or
            Slack. Deleting the voicemail does not take back alerts already sent
            to a phone, by email or by Slack.
          </li>
          <li>
            <strong className="text-white">Sending calls to other services:</strong>{" "}
            A team member can set Ockno to send finished calls to an AI
            assistant, such as Claude or Perplexity, or to a web address. An
            owner or admin can do the same for the whole team&apos;s calls,
            except private calls. Ockno sends the names on the call, or a phone
            number or email address where there is no name, the date, length,
            notes and tasks, and the transcript if chosen. A web address also
            receives the contact&apos;s details. The service handles what Ockno
            sends under the service&apos;s own terms, and deleting a call in
            Ockno does not delete what Ockno already sent.
          </li>
          <li>
            <strong className="text-white">How long calls are kept:</strong>{" "}
            Ockno deletes a recording made for call transcribing after about 30
            days, unless the business chooses 90 days, one year or never, or
            someone keeps the recording. Once Ockno has saved a copy, Ockno asks
            Twilio or Recall.ai to delete the original. Recall.ai deletes a
            recording and transcript within about 7 days in any case, and keeps
            the meeting&apos;s link with no end date. The company that
            transcribes for Recall.ai deletes the sound after transcribing it,
            but can keep data for up to 3 days if that deletion fails. Limited
            billing and log records can remain. Transcripts, notes and tasks
            stay until someone deletes them, and the call itself stays in the
            call history. A single note or task that is deleted is hidden, and
            stays in our database. Deleting a contact does not delete the
            contact&apos;s calls. Voicemails and a number&apos;s own recordings
            have no end date, at Ockno or at Twilio. Deleting a voicemail erases
            the recording and the text, at Ockno and at Twilio. The business has
            to ask us to erase a number&apos;s own recording.
          </li>
          <li>
            <strong className="text-white">When a team member leaves or a workspace closes:</strong>{" "}
            About 30 days after a team member leaves, Ockno deletes the
            transcripts, notes and recordings made for call transcribing of that
            team member&apos;s private calls, and of note taker calls where the
            team member never said who the call was with. When a workspace is
            deactivated or deleted, or a business asks us to close its account,
            Ockno starts deleting all of the workspace&apos;s data in Ockno 30
            days later, including calls and voicemails. Ockno keeps the
            workspace&apos;s name, billing and usage records, support requests,
            and files the organization itself uses.
          </li>
          <li>
            <strong className="text-white">If a business recorded you:</strong>{" "}
            The business decides how the recording is used and, within these
            limits, how long the recording is kept. For a copy or for deletion,
            contact the business. You can also contact us using the details at
            the end of this policy.
          </li>
        </UL>
      </section>

      <section id="mobile-app">
        <H2>Ockno iPhone App</H2>
        <P className="mb-4">
          The Ockno iPhone app signs in to the same account you use on the web.
          It uses what is on your phone only for the features below, and only
          when you use them:
        </P>
        <UL>
          <li>
            <strong className="text-white">Notifications:</strong>{" "}If you allow
            notifications, the app sends us your device&apos;s push notification
            token, its name, and the app version so we can deliver the alerts
            you choose. Notifications are delivered through Expo and Apple&apos;s
            push notification service. You can turn them off in your iPhone
            Settings at any time, and signing out of the app removes the token.
          </li>
          <li>
            <strong className="text-white">Microphone and calls:</strong>{" "}The app
            uses your microphone only during a call you place or answer from your
            business number. Calls are carried by Twilio. Your workspace keeps a
            record of each call (the phone numbers, time, and length). If a
            caller leaves a voicemail, the recording and a written transcript are
            saved to your workspace.
            Your settings and your business&apos;s settings decide whether calls
            are also recorded and transcribed. When a call is transcribed,
            Ockno&apos;s servers can send the transcript to an AI provider after
            the call, and the AI data sharing setting in the app does not change
            that. See <A href="#calls-and-meetings">Calls and Online Meetings</A> above.
          </li>
          <li>
            <strong className="text-white">Camera, photos, and files:</strong>{" "}
            The app opens your camera, photo library, or files only when you
            choose to attach something to a message or chat, and receives only
            the items you pick. It does not read the rest of your photo library.
          </li>
          <li>
            <strong className="text-white">Card payments:</strong>{" "}If your
            business takes card payments on the phone, the app uses your
            location only while a payment is being taken, because our payment
            processor, Stripe, requires it to prevent fraud.
          </li>
          <li>
            <strong className="text-white">AI features:</strong>{" "}Before the app
            sends anything to an AI provider, it shows you which providers it
            uses and asks for your permission. You can withdraw it at any time
            under AI data sharing in the app&apos;s Settings; the rest of the app
            keeps working without it.
          </li>
          <li>
            <strong className="text-white">Sign-in:</strong>{" "}Your sign-in is
            kept in your iPhone&apos;s Keychain.
          </li>
          <li>
            <strong className="text-white">No tracking:</strong>{" "}The app does
            not track you across other companies&apos; apps or websites, does
            not use your device&apos;s advertising identifier, and contains no
            third-party advertising or analytics tools.
          </li>
          <li>
            <strong className="text-white">Deleting your account:</strong>{" "}You
            can delete your account in the app under Settings, then Delete
            account. Your sign-in and profile are deleted right away. Records
            you added to a business, such as contacts and appointments, belong
            to that business&apos;s workspace and stay with it. If you are the
            only owner of an organization, the request goes to our team, who
            finish it and email you when it is done.
          </li>
        </UL>
      </section>

      <section id="connected-ai-apps">
        <H2>Connected AI Apps</H2>
        <P className="mb-4">
          You can connect Ockno to an AI app such as Claude, ChatGPT, Cursor,
          Claude Code or Antigravity through Ockno&apos;s MCP connector (see{" "}
          <A href="/ai-apps">Ockno in Claude and other AI apps</A>). This is how
          it handles your information:
        </P>
        <UL>
          <li>
            <strong className="text-white">You choose:</strong>{" "}
            An app connects only after you sign in to Ockno and allow it on
            Ockno&apos;s consent screen, which shows the app and what it is
            asking for. Reading is always included, except your Inbox
            conversations, the text of your documents, the notes and transcripts
            of your calls, and what belongs to another choice, such as new
            events. These are separate choices you can leave off: working in the
            Studio; building forms and landing pages; building automations,
            pipelines and calendars; setting up your email domain, phone numbers
            and texting registration; adding to what Ockno knows about your
            business; working on ads; updating contacts, opportunities, tasks
            and appointments; checking for new events; reading, drafting and
            sending messages from your Inbox; reading the notes and transcripts
            of your calls; drafting and sending documents for signature; adding
            files; and creating with Ockno&apos;s AI.
          </li>
          <li>
            <strong className="text-white">What the app receives:</strong>{" "}
            The answers to the requests the app makes, drawn from the businesses
            your Ockno account can see and limited to what you allowed, and any
            calls Ockno is set to send to the app. That can include personal
            information in your workspace, such as your contacts&apos; names,
            phone numbers and email addresses, when the app asks about them for
            you.
          </li>
          <li>
            <strong className="text-white">What Ockno keeps about a
            connection:</strong>{" "}The app&apos;s name and web address as it
            registered them, the account that connected it, what you allowed,
            when you connected it and when it last used Ockno. Its access
            tokens are stored only as one-way hashes. Ockno does not receive your
            conversations with the app; it receives only the requests the app
            sends to Ockno.
          </li>
          <li>
            <strong className="text-white">Changes in the Studio:</strong>{" "}Every
            edit an app makes to a video project&apos;s cut is recorded in that
            project&apos;s list of changes with the app&apos;s name, and can be
            undone there. A change an app makes to a project&apos;s brief, files
            or plan board, or to a media file&apos;s labels, is saved without an
            entry in that list. Pictures made for the app to look at, such as
            stills from your footage, are stored with your workspace&apos;s files.
          </li>
          <li>
            <strong className="text-white">Forms:</strong>{" "}A form an app builds is
            saved in your workspace and records each submission as a contact, like
            any Ockno form. An app can set Ockno to email each submission only to
            your own team or an address at your own domain, never to the person who
            filled in the form. The automation it sets up says which app made it,
            and you can turn it off or delete it in Ockno.
          </li>
          <li>
            <strong className="text-white">Automations:</strong>{" "}An automation
            an app writes or changes is saved in your workspace switched off, and
            only you can turn on one that messages your contacts. An app can turn
            on only an alert to your own team, and can turn any automation off.
            Each change is recorded in the automation&apos;s history with the
            app&apos;s name.
          </li>
          <li>
            <strong className="text-white">Email domain:</strong>{" "}A sending
            domain an app adds is registered with Ockno and saved in your
            workspace. No email is sent from the domain until you create the DNS
            records and the domain is verified. An app can&apos;t create DNS
            records or remove a domain. Sending email from the Inbox is a
            separate permission, described under Inbox below.
          </li>
          <li>
            <strong className="text-white">What Ockno knows about your
            business:</strong>{" "}Something an app adds is saved in your
            workspace as a note, with the app&apos;s name, and is not shown to
            your website visitors. A change an app suggests to a fact is saved
            beside that fact, with the app&apos;s name, and the fact stays as it
            is. Only you or your team can keep a note, accept a suggested
            change, or delete either, on the Brain page.
          </li>
          <li>
            <strong className="text-white">Ads:</strong>{" "}A campaign an app
            drafts is saved in your workspace as a draft. When an app checks a
            draft, Ockno sends the draft&apos;s settings to Meta or Google to be
            checked, and nothing is created in your ad account. A change an app
            proposes is saved with the app&apos;s name and the app&apos;s
            reason, and is applied in your ad account only after a person on
            your team approves the change in Ockno. Ockno records who approved
            or dismissed each change. An app can pause a running campaign
            without approval.
          </li>
          <li>
            <strong className="text-white">Contacts, opportunities and
            tasks:</strong>{" "}A contact, opportunity, task or note an app adds
            or changes is saved in your workspace at once. A contact an app
            adds records the app&apos;s name as the contact&apos;s source, and
            what a change adds to a contact&apos;s timeline names the app. Your
            workspace responds the same way as when a person on your team makes
            the change: an automation that is on can start, and a stage
            connected to an ad platform reports the stage&apos;s conversion to
            that platform. An app can&apos;t delete a contact, an opportunity
            or a task, and connected apps can add at most 200 contacts to one
            business a day.
          </li>
          <li>
            <strong className="text-white">New events:</strong>{" "}An app can
            set up a doorbell, which holds the kinds of event the app picks,
            such as a new contact, a missed call, a booking or a payment, until
            the app reads them. A held event can include personal information
            about the contact, such as a name, phone number and email address.
            The words of an incoming text or direct message are left out. Ockno
            deletes a held event when the app marks the event as read, or after
            30 days if the app does not. You can see and remove an app&apos;s
            doorbell in Connected Apps or on the workspace&apos;s Webhooks page,
            and removing a doorbell deletes the events it holds.
          </li>
          <li>
            <strong className="text-white">Inbox:</strong>{" "}If you allow it,
            an app can read your workspace&apos;s conversations with your
            contacts, including the words of texts, emails, direct messages and
            website chats, limited to the conversations your Ockno account can
            see. The app is told that a photo or file is attached but does not
            receive the photo or file. A message an app writes is saved in the
            conversation as a draft with the app&apos;s name, and sending a
            draft is a separate step that a person on your team or the app can
            take. An app can send only drafts it wrote. A message an app sends
            goes to the contact from your business&apos;s own number, email
            address or social account, is recorded as sent by the person who
            connected the app, and carries no mark that an app sent it. A draft
            that nobody sends is deleted after 30 days.
          </li>
          <li>
            <strong className="text-white">Calls:</strong>{" "}
            If you allow an app to read your calls, the app can read the notes,
            tasks and transcripts of the finished calls and meetings your Ockno
            account can open, once a contact is saved on the call, including the
            names of the people on the call. This choice starts off. An app can
            read a private call only if the call is yours. With this choice on,
            an app can also ask Ockno to tell the app when a call is ready, and
            can change whose calls are sent to the app. Tasks from calls that
            are not private are part of your task list, which every connected
            app can read.
          </li>
          <li>
            <strong className="text-white">Documents:</strong>{" "}If you allow
            it, an app can read the full text of the documents your Ockno
            account can open, write new drafts, and change drafts, including
            drafts a person wrote. A draft an app writes is saved in your
            workspace marked with the app&apos;s name. An app can send only a
            document it wrote. The signers then get an email from your business
            with a link to sign, the document is recorded as sent by the person
            who connected the app, and nothing on the sent document names the
            app. Only a person can send a document that bills the customer when
            it is signed, or mark a template ready to use. An app can&apos;t
            delete or void a document. When an app asks Ockno to find the
            signature lines in a PDF, pictures of the pages are sent to one of
            the AI model providers listed under How We Share Your Information.
          </li>
          <li>
            <strong className="text-white">Files:</strong>{" "}
            An app can add a file to your workspace&apos;s media library: text
            the app wrote, a file you gave the app, or a file at a public web
            link, which Ockno fetches and copies. A file an app adds is treated
            like one you upload yourself, and nothing in the library marks the
            file as added by an app. As with your own uploads, images and video
            are described automatically by one of the AI model providers listed
            under How We Share Your Information, and speech in video and audio
            is transcribed by Amazon Web Services, or by fal.ai when Amazon Web
            Services can&apos;t start transcribing a file. Every file in the
            library has its own web address, and anyone who has that address can
            open the file without signing in. An app can&apos;t delete, rename
            or move files.
          </li>
          <li>
            <strong className="text-white">Phone numbers and texting
            registration:</strong>{" "}An app can search for a phone number and
            propose it, and can fill in the registration US mobile carriers
            require before a business can text. A number is bought, and the
            registration is submitted, only when a person on your team does so
            in Ockno, where the price is shown first. The registration&apos;s
            answers are saved in your workspace, and business details such as
            the legal name, address and EIN (tax ID) are also saved to your
            business profile. If you give an app your EIN, the app can enter it,
            and Ockno then tells apps only whether the EIN is filled in, never
            the number. When you submit the registration, its answers, including
            the EIN, go to Twilio, which passes them to the registry and
            carriers that approve business texting.
          </li>
          <li>
            <strong className="text-white">Creating:</strong>{" "}An image,
            video, voice-over, piece of music or video ad that an app creates is
            made the same way as when you create in Ockno, uses your AI credits,
            and is saved in your workspace&apos;s media library marked as made
            with AI. An app can create only if you added Ockno to the app
            yourself and left creating ticked.
          </li>
          <li>
            <strong className="text-white">The app&apos;s own handling:</strong>{" "}
            Once an answer reaches the app, the app&apos;s provider (for example
            Anthropic for Claude or OpenAI for ChatGPT) handles it under its own
            terms and privacy policy. Ockno does not sell your information to
            these providers. Through the connection, an app&apos;s provider
            receives only what the app asks for and the calls Ockno is set to
            send. Anthropic, OpenAI and Google also receive information as
            Ockno&apos;s own AI providers, as described under How We Share Your
            Information.
          </li>
          <li>
            <strong className="text-white">How long it is kept:</strong>{" "}Access
            tokens expire after one hour and refresh tokens after 30 days, and
            expired tokens are deleted a day later. When a request takes longer
            than the app waits, its answer is kept for up to 30 minutes so the
            app can collect it, then deleted.
          </li>
          <li>
            <strong className="text-white">Disconnecting:</strong>{" "}In Ockno, open
            Settings, then Account, then Connected Apps, and choose Disconnect.
            Every token issued to that app is deleted at once and its next
            request is refused. You can also remove Ockno inside the app.
            Deleting your Ockno account disconnects every app the same way.
            If you gave Ockno an assistant&apos;s web address to send your calls
            to, disconnecting the app does not stop Ockno from sending calls to
            that address. Remove the assistant under &quot;Send your calls to
            your AI assistant&quot; to stop the calls.
          </li>
        </UL>
        <P className="mt-4">
          Questions about connected apps go to the contact details at the end of
          this policy.
        </P>
      </section>

      <section>
        <H2>Data Retention</H2>
        <P>
          We retain your information for as long as your account is active or as
          needed to provide you Services. We also retain information as necessary
          to comply with legal obligations, resolve disputes, and enforce our
          agreements.
        </P>
        <P className="mt-4">
          Recordings, transcripts and notes of calls and meetings are kept as
          described under Calls and Online Meetings above.
        </P>
        <P className="mt-4">
          Lead and attribution data synced through our platform is retained
          according to your subscription plan and settings. You may request
          deletion of your data at any time by contacting us.
        </P>
        <P className="mt-4">
          When you disconnect a Google service or revoke Ockno&apos;s access, we
          delete the stored OAuth tokens for that connection immediately. Data
          previously synced from that service (for example cached campaign
          performance metrics) is deleted within 30 days of the disconnection
          unless we are required to keep it by law.
          Appointments are part of your Ockno calendar and are kept after you
          disconnect Google Calendar, with their Google Meet links, the
          identifiers of the Google event and calendar, a record of whose Google
          Calendar each link came from, and the start time of an appointment
          that was moved in Google Calendar.
        </P>
      </section>

      <section>
        <H2>Data Security</H2>
        <P className="mb-4">
          We implement industry-standard security measures to protect your
          information, including:
        </P>
        <UL>
          <li>Encryption of data in transit (TLS/SSL) and at rest</li>
          <li>Secure authentication and access controls</li>
          <li>Regular security assessments and monitoring</li>
          <li>Limited employee access to sensitive data</li>
        </UL>
        <P className="mt-4">
          While we strive to protect your information, no method of transmission
          or storage is 100% secure. We cannot guarantee absolute security.
        </P>
      </section>

      <section>
        <H2>Website Analytics</H2>
        <P>
          We use Google Analytics 4 on ockno.com to understand how visitors find
          and use our website. It collects information such as the pages you
          view, the time spent on them, your approximate location derived from a
          truncated IP address, your device and browser type, and the referring
          site or campaign that brought you here. This is separate from the
          Google Analytics data you may connect to Ockno as a customer, which is
          covered in the{" "}
          <strong className="text-white">Google API Services</strong>{" "}section
          above.
        </P>
        <P className="mt-4">
          We use this information only in aggregate, to measure traffic and
          improve the site. We do not use it to build advertising profiles, and
          we do not sell it. Google&apos;s handling of this data is governed by
          its own{" "}
          <A href="https://policies.google.com/privacy">Privacy Policy</A>, and
          you can read how Google uses data from sites that use its services{" "}
          <A href="https://policies.google.com/technologies/partner-sites">
            here
          </A>
          .
        </P>
        <P className="mt-4">
          You can opt out of Google Analytics on any site by installing the{" "}
          <A href="https://tools.google.com/dlpage/gaoptout">
            Google Analytics Opt-out Browser Add-on
          </A>
          , or by blocking analytics cookies in your browser settings. Blocking
          them does not affect your ability to use our website.
        </P>
      </section>

      <section>
        <H2>Your Rights and Choices</H2>
        <P className="mb-4">
          Depending on your location, you may have the following rights:
        </P>
        <UL>
          <li>
            <strong className="text-white">Access:</strong>{" "}Request a copy of the
            personal information we hold about you.
          </li>
          <li>
            <strong className="text-white">Correction:</strong>{" "}Request
            correction of inaccurate or incomplete information.
          </li>
          <li>
            <strong className="text-white">Deletion:</strong>{" "}Request deletion of
            your personal information, subject to certain exceptions. You can
            also delete your account yourself in the Ockno iPhone app (see{" "}
            <strong className="text-white">Ockno iPhone App</strong>{" "}above).
          </li>
          <li>
            <strong className="text-white">Portability:</strong>{" "}Request a
            portable copy of your data in a structured format.
          </li>
          <li>
            <strong className="text-white">Opt-Out:</strong>{" "}Unsubscribe from
            marketing communications at any time, and opt out of website
            analytics as described under{" "}
            <strong className="text-white">Website Analytics</strong>{" "}above.
          </li>
          <li>
            <strong className="text-white">Restrict Processing:</strong>{" "}Request
            limitation of how we process your data in certain circumstances.
          </li>
        </UL>
        <P className="mt-4">
          To exercise these rights, please contact us at the information provided
          below.
        </P>
      </section>

      <section>
        <H2>California Privacy Rights</H2>
        <P>
          If you are a California resident, you have additional rights under the
          California Consumer Privacy Act (CCPA), including the right to know what
          personal information we collect, request deletion, and opt out of the
          sale of personal information. As noted above, we do not sell personal
          information.
        </P>
        <P className="mt-4">
          To make a request, contact us using the information below. We will
          verify your identity before processing your request.
        </P>
      </section>

      <section>
        <H2>International Data Transfers</H2>
        <P>
          Your information may be transferred to and processed in countries other
          than your own. We take appropriate safeguards to ensure your data is
          protected in accordance with this Privacy Policy and applicable law.
        </P>
      </section>

      <section>
        <H2>Children&apos;s Privacy</H2>
        <P>
          Our Services are not directed to individuals under the age of 18. We do
          not knowingly collect personal information from children. If you believe
          we have inadvertently collected such information, please contact us
          immediately.
        </P>
      </section>

      <section>
        <H2>Third-Party Links</H2>
        <P>
          Our Services may contain links to third-party websites or services. We
          are not responsible for the privacy practices of these external sites.
          We encourage you to review their privacy policies.
        </P>
      </section>

      <section>
        <H2>Changes to This Policy</H2>
        <P>
          We may update this Privacy Policy from time to time. We will notify you
          of material changes by posting the updated policy on our website and
          updating the &quot;Last Updated&quot; date. Your continued use of the
          Services after changes become effective constitutes acceptance of the
          revised policy.
        </P>
      </section>

      <section>
        <H2>Contact Us</H2>
        <P className="mb-4">
          If you have questions about this Privacy Policy or wish to exercise your
          rights, please contact us:
        </P>
        <ContactBox />
      </section>
    </LegalShell>
  );
}
