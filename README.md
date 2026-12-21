# Handshake Project
**Live Demo**: [https://handshake-project-theta.vercel.app/]
## What the prototype does

The prototype assigns badges to job postings based on activity.

**If applications are handled on Handshake:**

- The algorithm looks at activity (the job posting being edited, rejections, communication with applicants, etc.), excluding the initial posting.
- If there is activity within a span of 7 days, the job posting receives an **"Actively Recruiting"** badge.

**If applications are handled externally:**

- Users who click the external link receive a check-in pop-up 2 weeks after applying.
- The check-in collects information on the application (was there a response, no response, or did they not apply).
- Based on those who receive the check-in, we see the rate at which the company responds: heard back ÷ (prompted − didn't apply).
- If the rate from the past month's check-ins is at 10%, the posting receives an **"Applicants Hear Back"** badge.
- The "Applicants Hear Back" badge has an info button that shows how many applicants heard back(e.g "Based on X of Y applicants who checked in this month")

Both types of badges are filterable under **"Responsive Employer."**

This prototype shows what the student would be able to see. I have no access to the underlying systems, so building the backend would force too many assumptions. You can, however, see the badges and even see them in action.

## How to run it
To run locally (requires Node.js):

```
npm install
npm run dev
```
Then open http://localhost:5173 in your browser. If that port is busy, please refer to the port stated in your terminal.

### Trying the check-in
Once it's running, a check-in pop-up will appear. This check-in is for the DoorDash posting. Since it is one check-in away from the needed amount, whether you answer "Heard Back" or not, it will show a badge. But if you click "Not now", you will be able to see the posting without the badge. 

Since nothing is saved, please feel free to refresh the page to go back to the check-in pop-up and test different scenarios.

## AI tools I used and my rules for working with an agent

I worked with Claude Code, and the rules I followed can be found in `CLAUDE.md`. In terms of prompting, I follow a structure that takes away a lot of the decision-making from Claude. For example, after creating the scaffolding with AI and needing to add the functions that handle the badges, my prompts followed this format: **What the goal is + Where I want it implemented + How I want it to work.**. Note that Claude chat was used to streamline research to ensure prompt accuracy.

Example prompt:

> Move check-ins into App-level useState seeded from checkins.json. Build a CheckInPrompt modal styled like Handshake: it opens on load for the first external application applied 14–28 days ago with no check-in submitted. Options: Heard back, Nothing yet, Didn't apply, plus Not now. Submitting appends { jobId, daysAgo: 0, answer } to checkins state, closes the modal, shows a brief thank-you message, and the badges recompute. Use the existing functions in src/lib/badges.js; don't change their logic.

Since `CLAUDE.md` requires non-obvious decisions to be noted, I double-check every decision to make sure it follows my specifications and requirements.

## One AI output I kept, changed, or threw out

One output I kept was a suggestion for Handshake-internal applications. It noted that the function did not account for initial activity: since creating a posting counted as activity, every new posting would count as actively recruiting for its first week, which would dilute the badge. I accepted its suggestion to exclude the creation of a job posting from the activity used to measure how active an employer is.

## One choice I made in how the code works

One choice I made in how the code works is a minimum number of check-ins before an external job can get the "Applicants hear back" badge. The badge uses a response rate: the number of students who said they heard back, divided by the number of students we asked (promptedCount) minus anyone who said they didn't actually apply. If that rate is 10% or higher, the job can be tagged as one where people are hearing back.

This formula is misleading when a small number of people answer. The students who hear back are more likely to reply to the check-in, so a few answers can push a job over 10% even if most applicants never heard anything. So what I did is require at least 10 check-ins within the last 30 days to be considered for the badge at all. For example, DoorDash has 9 check-ins before the user replies. When you reply it will have 10 check-ins this month, making it eligible to receive a badge. If you choose "Not Now" however, it will not get a badge at all.

## Assumptions

- Handshake has access to activity for employers that handle applications on Handshake's website (posting last updated, applicants reviewed, etc.).
- Handshake knows when a user clicks an "Apply Externally" button, but does not know whether the user ended up applying.
- Students who heard back are more likely to respond to the check-in than students who did not.
