# Mivick website

A static website for small service businesses, ready for GitHub Pages at `https://mivick.com`. No framework, paid service, or build dependency is required to serve the included HTML.

## Preview and edit

With Node.js 20 or newer:

```sh
node scripts/serve.mjs
```

Open `http://127.0.0.1:4173`. Stop with Ctrl+C. The preview server binds to localhost only and is not a production server. Opening HTML directly with `file://` will not resolve the root-relative asset paths correctly.

All page content, shared navigation, metadata, pricing, and templates are maintained in `scripts/build.mjs`. Edit that source, then regenerate:

```sh
node scripts/build.mjs
node --check site.js
node scripts/check.mjs
```

`site.css` contains the responsive visual system. `site.js` adds the mobile menu, scenario switcher, copy buttons, and email message builder. The optional package scripts mirror the commands above; there is nothing to install.

## Deploy to GitHub Pages

1. Back up the current repository or create a review branch.
2. Replace the website files with the contents of **this folder**, including the route directories, shared assets, and `CNAME`. Preserve any repository configuration unrelated to the website.
3. Remove the old `README.txt`; it duplicates outdated deployment notes. Replace old root-level page HTML with the lightweight redirects included here.
4. Commit and push to the branch configured for GitHub Pages, or open a pull request for review first.
5. Keep `mivick.com` configured as the custom domain. No DNS change is needed if the existing Pages configuration remains in place.
6. After deployment completes, verify home, services, examples, pricing, contact, a legacy `.html` redirect, and an unknown URL on the live domain. Send a real test email from an external mailbox and confirm receipt in the monitored Mivick mailbox.

**Do not upload the outreach prospect list or message drafts with the website.** They are deliberately outside this folder.

Repository: https://github.com/DrRobuxic/mivick-website. Changes should be reviewed on a branch before they are merged into the GitHub Pages source branch.

## Contact behavior

The published email remains `alinoor@mivick.com`. Individual founder emails and an option to email all three founders remain available. Verify that the mailbox is monitored.

The contact form is explicitly an **email message builder**, not a server submission. It prepares a draft, shows the recipient and message, and offers an email-app link plus a copy option for webmail. Nothing is sent by the website. No fields are stored in browser storage or submitted to a third-party form service.

For direct form delivery later, configure a real backend or a form service under a business-controlled account. Show a success message only after the endpoint confirms receipt, include a visible failure fallback, validate on the server, and test delivery to the monitored inbox. Update the privacy page when adding a service. Do not paste an unconfigured or guessed endpoint into production.

## Routes and compatibility

Canonical routes: `/`, `/services/`, `/examples/`, `/pricing/`, `/about/`, `/leadership/`, `/approach/`, `/contact/`, `/faq/`, `/capabilities/`, `/privacy/`.

Old `.html` addresses redirect to the matching directory route. `partnership.html` redirects to `/services/`. JavaScript redirects preserve query strings and fragments, with a meta refresh and a visible link as fallbacks. Root `/index.html` serves the home page with `/` as its canonical URL; it does not force a redirect. `404.html` provides a real recovery page when served by GitHub Pages.

Existing links to service anchors (`#web`, `#software`, `#automation`, `#systems`) and plans (`#standard`, `#duo`, `#ultra`) remain supported. The home workflow concept retains `#systems-studio`.

## Design and content decisions

- Specific positioning for small service businesses, with concrete examples of websites, software, and connected work.
- A shorter homepage, fewer top-level navigation choices, and contact links near the services and prices.
- Existing prices and the five-update Standard/Duo allowances retained. Ultra remains a prioritized engagement without a fixed monthly request cap.
- Existing founder names and roles retained. AliNoor is the primary inquiry contact, with access to the full team.
- Fictional examples clearly labeled. No client logos, testimonials, conversion results, or delivery promises invented.
- Original logo, favicons, social image, custom domain, and CodeQL configuration retained.
- Repeated page copies, loading screens, custom cursor, continuous canvas animation, card-tilt listeners, marquees, and layers of old CSS overrides removed.
- Keyboard focus styles, a skip link, labels, reduced-motion support, native FAQ disclosures, and mobile menu keyboard behavior included. Navigation and direct email links remain usable without JavaScript.
- Google Fonts are optional; system fonts are the fallback. The privacy page describes font and hosting requests. There are no added analytics or trackers.

The CodeQL configuration was preserved from the supplied archive; it was not executed in GitHub during this local revision.
