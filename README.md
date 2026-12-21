# Handshake Project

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
