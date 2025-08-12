# [CPRG-312] Web Security: Project Phase 4

This repository contains code for React Frontend **(UploadBox)** and Express Backend **(ExpressApp)**.  
Check the **README.md** file for each of these project to understand how to run these projects.  
To run this project you will need MongoDB, so please install if you don't have it.

**Note**

> In _Project Phase 4_, you have to identify the security issues in your project using a security testing tool.  
> But some students don't have a UI in their project and having a UI makes it easy to run **OWASP ZAP** tool.  
> So I have created these project, basically I took the code of _ABAC lab_ and add a react frontend to it.


# Part C – Ethical and Legal Considerations
Ethical Responsibilities of Security Professionals
While testing my app, I made sure everything was done in a safe and controlled environment.
All my SQL injection and XSS attempts were run only on my own local server, never on a public or live site.
I followed the principle that security testing should only be done with permission, and in this case, I was both the developer and tester.
The main goal was to improve security, not to cause damage or steal any data.

## Legal Implications of Security Testing
Because this app handles user accounts and file uploads, I thought about privacy laws like PIPEDA in Canada and GDPR in Europe.
These rules say we have to protect user data, collect only what’s needed, and keep it secure.
During testing, I didn’t use any real user data — all test accounts and files were fake — and I made sure nothing sensitive was stored or exposed.

## Reflection
I realized that even something as simple as a missing HTTP header can be a real risk, since attackers can use it to inject malicious content.
I kept my actions ethical by testing locally, avoiding any real data, and documenting everything.
This way, the process stayed safe, legal, and fair.

# Part D – Documenting the Security Process
Security Testing
Manual Testing

SQL injection: Tried payloads like ' OR '1'='1 in login and comment fields.

XSS: Tried <script>alert("XSS")</script> in the comment field.

Checked that the app correctly blocked or ignored these inputs.

npm audit

Ran npm audit to check for vulnerable packages.

No high or critical issues were found after updating packages.

## OWASP ZAP

Scanned http://localhost:3000 and found missing or incomplete Content-Security-Policy (CSP) headers on 404 pages, as well as some informational alerts.

## Vulnerability Fixes
Missing or incomplete CSP on some responses → Added Helmet middleware with a strict CSP policy and a custom middleware to apply CSP to all responses, including error pages and /sitemap.xml.

Exposed “X-Powered-By” header → Disabled it with app.disable('x-powered-by') to hide Express version info.

Potential XSS risk in comments → Ensured all inputs are sanitized before being saved or displayed.

After these fixes, I re-scanned with ZAP and confirmed there were 0 alerts.

## Testing Tools
npm audit – Checked for vulnerabilities in dependencies.

OWASP ZAP – Automated scan for missing headers, injection risks, and other common security problems.

Manual testing – Helped me test for SQL injection and XSS in realistic ways that tools might miss.

# Lessons Learned
I learned that security testing is a mix of manual and automated work — both are needed to get a full picture.
One of the hardest parts was figuring out why the CSP alert wouldn’t go away; I eventually learned it was because the 404 response didn’t include the same CSP as normal pages.
This project taught me that small details, like consistent headers, can make a big difference in security.
I also learned to think like an attacker, which made it easier to spot potential weak points.

