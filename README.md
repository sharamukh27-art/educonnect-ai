# EduConnect AI

A coaching-institute website with an admission form that saves each enquiry, sorts it with AI, and alerts staff by email and Google Sheets.

    Form > /api/admissions > Supabase > n8n webhook > AI > Gmail + Google Sheets

Do the steps in order. Each one ends with a check. Don't move on until it passes.

## 1. Run the website

Needs Node.js 20.9 or newer. In this folder:

    npm install
    npm run dev

**Check:** http://localhost:3000 opens and all six pages work. The form will say the enquiry was not saved. That is correct, because there is no database yet.

## 2. Connect Supabase

1. Create a project at supabase.com.
2. SQL Editor > New query > paste `supabase/schema.sql` > Run.
3. Copy `.env.example` to `.env.local`.
4. From Project Settings, copy the project URL and a **secret key** (starts with `sb_secret_`) into it. Don't use the older `service_role` key: Supabase is retiring it.
5. Put any long random text in `IP_HASH_SECRET`.
6. Restart `npm run dev`.

**Check:** send a made-up enquiry. It appears in Table Editor > `admission_leads`, with `automation_status` = `failed`. That is expected until step 3.

## 3. Connect n8n

1. In n8n, create a workflow > menu > Import from File > `n8n/admission-manager.json`.
2. Create a Google Sheet called **Admission Leads** with a tab whose first row is exactly:
   `Date | Name | Phone | Class | Subject | Category | Priority | Status`
3. Open each node and connect it:
   - **Webhook**: new Header Auth credential. Name `x-educonnect-secret`, value = a long random text.
   - **Gemini model**: your API key, then choose a current model from the list. You can swap in another provider's chat model node.
   - **Email staff**: your Gmail account, and your own address in "To".
   - **Add to sheet**: your Google account, then pick the document and tab.
4. Publish or activate the workflow. Copy the Webhook node's **Production URL**, not the Test URL.
5. Put the URL and the same secret text in `.env.local`, then restart.

If a node looks different after import, your n8n is newer than the format I wrote it in. Recreate that node with the same name and settings.

**Check:** send another enquiry. The email arrives, a sheet row appears, and `automation_status` = `sent`.
**Check the fallback:** switch the workflow off and send one more. The visitor still sees success, and the row says `failed`.

`sent` means n8n accepted the lead. If the email or sheet step then fails, it shows under Executions in n8n.

## 4. Put it online

1. Push to GitHub. `.env.local` is ignored; confirm that it is not in the repository.
2. Import the repository in Vercel and add the same five environment variables.
3. Deploy. n8n must also be online: an n8n on your own laptop can't be reached from Vercel.

**Check:** repeat the enquiry test on the live URL, on a phone. Then open the browser's developer tools > Sources and search for `sb_secret_`. There should be no results.

## Changing it for a client

- `lib/site.ts`: name, address, WhatsApp number, courses, teachers.
- `app/globals.css`: colours (top of the file).
- `app/about/page.tsx`, `app/page.tsx`: wording. Every claim must be true for that client.
- The email subject in the n8n workflow.
- Set `isDemo: false` only when all the sample content has gone.

Give each client their own Supabase project, n8n credentials and sheet, in accounts that they own.

## Before real students use it

The form collects children's details. It asks for a parent or guardian when the student is under 18, but it does not verify that. Have the institute check its duties under India's Digital Personal Data Protection Act, agree how long leads are kept, and correct the privacy text on the Contact page. Also check whether your AI provider's free tier uses submitted text for training.

The AI receives only the class, subject and message, never the name, phone or email fields. A parent could still type personal details into the message.
