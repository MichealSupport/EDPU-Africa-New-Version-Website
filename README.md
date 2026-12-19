# EDPU Africa CBC Website

Official website project for **EDPU Africa CBC**, a Rwanda-based Community Benefits Company working to improve access to early detection and prevention of non-communicable diseases (NCDs) through AI-supported screening technologies.

**Tagline:** LENA — Live Early, Nurture Always.

## About the project

This repository contains the responsive, multi-page EDPU Africa website. It is a static front-end website built with HTML, CSS, JavaScript, images, fonts and video assets. No package manager or build step is required to preview the site.

## Website pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Introduction to EDPU Africa, its mission and services |
| Who We Are | `aboutus.html` | Organization background, mission, values and team information |
| Our Technology | `edputech.html` | AI-supported screening technology and Preventive Healthcare Screening Platform (PHSP) |
| Our Impact | `impact.html` | Screening reach, regional impact and achievements |
| FAQs | `faq.html` | Frequently asked questions about EDPU's services |
| Careers | `careers.html` | Career and opportunity information |
| Newsroom | `newsroom.html` | News, updates and media content |
| Contact Us | `contactus.html` | Contact information, enquiry form and location map |
| Privacy, Data Protection & Terms | `privacy.html` | Privacy policy, data protection information, terms and conditions, and code of conduct |

## Project structure

```text
.
├── index.html
├── aboutus.html
├── edputech.html
├── impact.html
├── faq.html
├── careers.html
├── newsroom.html
├── contactus.html
├── privacy.html
├── css/
│   ├── site.css
│   ├── style.css
│   ├── legal-page.css
│   └── contact-page.css
├── js/
│   ├── site.js
│   ├── script.js
│   ├── menumaker.js
│   └── supporting libraries
├── images/       # Website images, logos, icons and map assets
├── fonts/        # Local font assets
├── assets/       # Supporting assets
├── documents/    # Supporting documents
└── Videos/       # Website video assets
```

## Run locally

You can open `index.html` directly in a modern browser. For more reliable local testing, run a small HTTP server from the project root.

### Python

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

Stop the server with `Ctrl+C`.

## Deploy with GitHub Pages

1. Create a GitHub repository for the website.
2. Upload or push the **contents** of this project folder to the repository's root directory. Keep `index.html` at the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the branch you want to publish (commonly `main`) and the `/ (root)` folder, then save.
6. Wait for GitHub Pages to complete deployment. GitHub will display the published website URL in the Pages settings.
7. Open the published URL and test every page, navigation item, image, video, map and form.

If using a custom domain, configure it in GitHub Pages and update the domain's DNS records according to GitHub's current instructions. Enable HTTPS when it becomes available.

## Contact information shown on the website

- **Email:** info@edpuafrica.rw
- **Telephone:** +250 789 640 067
- **Address:** ECD Plaza, KN 4 A.23, Kiyovu Sector, Nyarugenge District, Kigali, Rwanda
- **Office hours:** Monday–Friday, 8:00 AM–5:00 PM

Please verify these details before publishing if they have changed.

## Contact form behavior

The current Contact Us form uses a `mailto:` workflow in `js/site.js`. When a visitor submits the form, the website prepares an email addressed to `info@edpuafrica.rw` and opens the visitor's configured email application.

**Important:** The form does not currently send enquiries directly to a website server, save submissions in a database, or provide server-side delivery confirmation. For direct online submission, connect and test a suitable backend or trusted form-processing service before launch. Add appropriate spam protection and privacy disclosures as part of that integration.

## Privacy, health information and legal review

The website includes privacy, data-protection and terms information in `privacy.html`. The public Contact Us form is a general enquiry channel; visitors should not submit medical records or sensitive clinical details through it.

Before production publication:

- Have qualified legal counsel review the Privacy Policy, Terms and Conditions, Code of Conduct and governing-law/jurisdiction provisions.
- Have EDPU's responsible data-protection lead confirm that statements about data collection, lawful bases, retention, security controls, service providers and international transfers accurately describe actual operations.
- Confirm that any clinical screening data is handled through the appropriate approved systems and processes, not the general website enquiry form.
- Confirm the website's cookie, analytics, embedded-map and third-party-resource behavior and disclose it accurately.
- Do not treat the website text as a legal compliance certification or substitute for legal advice.

## Before launch checklist

- [ ] Confirm all organization details, contact information and page content.
- [ ] Verify screening figures, impact claims, partner references and programme descriptions.
- [ ] Confirm all current vacancies and application deadlines before advertising them.
- [ ] Review and approve legal and data-protection content.
- [ ] Test the website on mobile, tablet and desktop screen sizes.
- [ ] Test all navigation links, footer links, forms, email/telephone links, map and media.
- [ ] Check image/video permissions and accessibility (alt text, keyboard navigation, contrast and form labels).
- [ ] Decide whether the `mailto:` form is sufficient or integrate a secure submission backend.
- [ ] Configure the production domain and HTTPS.

## Technology

- HTML5
- CSS3 and responsive layout styling
- JavaScript
- Existing front-end libraries and assets included in the repository

There is currently no required Node.js build, dependency installation or compilation step.

## Content and ownership

This repository is intended for the EDPU Africa CBC website. Confirm that the organization has the necessary rights and permissions for all logos, photographs, videos, fonts, documents and third-party assets before public distribution.

---

**EDPU Africa CBC**  
**LENA — Live Early, Nurture Always.**
