# Siplify Vending — Astro website

Static Astro 7 marketing site for Siplify Vending LLC. No front-end framework runtime required for the pages.

## Run locally
Node 22.12+ (Node 24 recommended).
```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Contact email delivery (required before launch)
The native accessible form POSTs to https://formsubmit.co/siplify.vending@gmail.com (FormSubmit). Submit one test after deploying, open the activation email in the destination inbox, confirm the address, and send a second test. Check spam and the actual delivered fields. Do not advertise the form as activated until this is confirmed. FormSubmit performs anti-spam checks including CAPTCHA; direct mailto link is available as an alternate route. No credentials are embedded. Replace the endpoint with the confirmed random token if desired (see https://formsubmit.co/documentation). The privacy notice discloses the provider. Review its terms and retention/privacy policies before launch.

## Publish on your own domain
Set the build-time SITE_URL to the real public HTTPS origin and rebuild (e.g. SITE_URL=https://your-domain.com SITE_BASE=/ npm run build). Host dist/ on any static host, with directory indexing and HTTPS. This updates canonical URLs, Open Graph, JSON-LD, sitemap, llms.txt and the contact success redirect. The default is the GitHub account origin; the deployment workflow derives the final origin and base path from Pages. Project-subpath robots.txt files do not control crawlers at the host root; the included directives become effective on a dedicated custom domain. Submit sitemap.xml in verified Google Search Console after publishing; register an eligible Google Business Profile (service-area business if appropriate). Do not claim an office address that is not customer-facing. Verify actual inventory and equipment origin before editing copy.

## Accessibility
Designed toward WCAG 2.2 AA, not a certification or legal opinion. The DOJ ADA web guidance applies to covered public accommodations; New Jersey Law Against Discrimination may also apply. Review with an accessibility specialist and legal adviser before public launch. Test keyboard-only navigation, focus visibility, 200% zoom / 320px reflow, reduced motion, screen readers, form validation, external CAPTCHA and confirmation flow. Accessibility and privacy pages are included; verify statements before launch. There are no customer reviews, machine specifications, guarantees or installed sites invented in this source.

## Search and AI discovery
Per-page metadata, canonical links, Open Graph, semantic HTML, crawlable navigation, organization and service JSON-LD, robots.txt and sitemap.xml. OAI-SearchBot permitted; GPTBot disallowed separately to avoid opting into training by default. Optional llms.txt summarises source pages; this is not a ranking requirement. Google SEO and AI inclusion cannot be guaranteed. Verify structured data and inspect actual deployed URLs in Search Console. Update content when suppliers and inventory are finalized.

## Visuals
Existing Siplify concept board used as mockup imagery; not a photograph of purchased equipment. Palette: forest #163C36, ivory #F7F5EF, sage #A9C2B5 and terracotta #CE785E. All content focuses on permanent indoor beverage placement; no mobile vending.

## GitHub Pages deployment

This project is compatible with a GitHub Pages project site and a custom domain.
GitHub's Pages terms restrict online business and transaction-oriented uses: see
https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits.
Confirm eligibility before commercial production use. The Astro source can instead
be deployed on a commercial-friendly static host without code changes.

1. Create an empty repository named siplify-vending under your GitHub account.
   Free personal GitHub Pages normally requires a public repository; no secrets
   should be committed. Upload the extracted source (including .github/workflows),
   or push from a terminal following the steps below.
2. In repo Settings > Pages, under Build and deployment, choose GitHub Actions.
3. Open Actions > Deploy Astro to GitHub Pages > Run workflow (main). The workflow
   reads GitHub's Pages configuration for the origin and project base path.
4. Wait for both build and deploy jobs to pass. Confirm the site, services, contact,
   stylesheet, and logo load at the URL returned by the deployment. A proposed
   URL, if using this repo name, is https://joyceyhchung.github.io/siplify-vending/.
5. Optional build variable overrides: Repository Settings > Secrets and variables >
   Actions > Variables. Set SITE_URL (origin only) and SITE_BASE (e.g. /siplify-vending
   or / for custom domain). If using automatic Pages config, leave these unset.

### Push the extracted source from your computer

```sh
git init -b main
git add .
git commit -m "Initial Siplify Astro website"
git remote add origin https://github.com/joyceyhchung/siplify-vending.git
git push -u origin main
```

Authenticate with your own GitHub account using Git Credential Manager or gh auth login.
Never place tokens in source code, remote URLs, or workflow files.

### Custom domain (example, not a registered domain)

- Own or purchase the domain first. In GitHub account Settings > Pages, add and
  verify the domain using the exact DNS TXT record shown by GitHub.
- In the Siplify repository Settings > Pages, enter the custom domain. If using
  custom GitHub Actions, the repository Pages custom domain setting is authoritative.
- At your registrar's DNS dashboard, for the apex add these A records at @:
  185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153.
  For www add CNAME to joyceyhchung.github.io (not /siplify-vending).
  Preserve existing email MX, TXT, SPF and DKIM records. Resolve conflicting
  A/AAAA/CNAME records for the same names and avoid wildcard records.
- Wait for the DNS check and then select Enforce HTTPS. DNS and certificate provisioning
  can take time. Re-run the workflow once the Pages domain is configured. When setting
  build overrides, use SITE_URL=https://your-real-domain.example and SITE_BASE=/.
- Verify both apex and www redirect to your preferred HTTPS domain, including all pages,
  assets, sitemap URLs and contact form redirect. Only then begin Search Console setup.

### Contact form activation

The form already points to the specified inbox, siplify.vending@gmail.com.
Once the final public URL is working:
1. Navigate to Contact and submit a clearly labelled test inquiry.
2. Open the FormSubmit activation email in the destination Gmail inbox, checking Spam.
3. Confirm the activation link. Submit another test from the final site; confirm the
   email arrives, the sender fields are accurate, and the confirmation redirect works.
4. If using the optional random endpoint token delivered on activation, replace the
   form action in src/pages/contact.astro, commit, and redeploy. Keep captcha and
   direct email fallback in place; test the complete flow with keyboard access.
5. The site uses a third-party email provider, so leave the privacy notice in place.

Reference: https://formsubmit.co/documentation and
https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

The project build has been locally verified for both a nested project path and a root
custom-domain path. No claim of remote production deployment, domain ownership, or
successful email delivery is made by including this configuration.
