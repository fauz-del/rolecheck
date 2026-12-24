# RoleCheck

I built this Chrome extension to stop losing time on junior frontend listings that ask for years of experience, hide the pay, or are closed to applicants in Nigeria.

## What it does

- Searches Himalayas and Jobicy for remote roles I can apply for from Nigeria
- Reads a job page on Jobberman or Wellfound when I click "Check this job"
- Skips or flags listings that mention fees, unpaid work or 3+ years of experience
- Scores a job against my resume using Gemini
- Keeps a shortlist where I mark each job Applied, Interview, Offer or Rejected

## Built with

React, TypeScript, Vite, CRXJS, Chrome Manifest V3 and the Gemini API

## Run it

You need Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```


Open `chrome://extensions`, turn on Developer mode, click "Load unpacked" and choose the `dist` folder. For the AI score, save your resume and your own Gemini API key in the side panel.

## Your data

Your resume, API key and shortlist stay in Chrome on your computer. When you ask for an AI score, the resume and job text go to Google, with email addresses and phone numbers removed first.

## Limits

- The rules are simple text checks, so read the listing before you decide
- It does not confirm that a company is real
- A site redesign can stop the page reader from working

## Next

Scam warnings, application emails from my own template, and follow-up reminders.

## Job data

[Himalayas](https://himalayas.app) and [Jobicy](https://jobicy.com)
