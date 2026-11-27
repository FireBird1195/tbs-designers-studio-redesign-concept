# Audit of the current site, 27 Nov 2026 (private)

## Root-domain redirect: what was observed (not a diagnosis)
- **Earlier on 27 Nov 2026 (your preliminary research):** `https://tbsdesignersstudio.com/` redirected to an unrelated ecommerce storefront showing a Bass Pro Shops hat. The inner pages loaded normally.
- **My checks at about 07:12 UTC on 27 Nov 2026 (read-only):**
  - Header check (`curl --max-redirs 0`) from my cloud environment: **BLOCKED**. The network proxy refuses this host, so I got no result.
  - Fetch-tool request for `/`: the normal TBS homepage came back. The canonical URL and links point to tbsdesignersstudio.com, and **no cross-host redirect was reported**. The About, Services, Portfolio and Contact pages also returned TBS content.
- **Second check, about 07:30 UTC on 27 Nov 2026, from your PC's in-app browser (read-only, run from the /portfolio/ page; the root page was never opened):**
  - `fetch('/', {redirect:'manual'})` returned **an opaque redirect**, so the server answers `/` with a redirect.
  - A normal `fetch('/')` **failed**, which is what the browser does when a redirect leads to another domain (a CORS block).
  - `fetch('/?x=1')` returned **200 with the normal TBS homepage**.
  - **What this suggests:** the bare root URL redirects off-site, while the same page with a query string is served normally. That is consistent with a targeted redirect rule (in .htaccess, a plugin, the server or a CDN). The destination domain was not recorded and was not visited.
- **Still unknown:** whether the redirect is intermittent, or only fires for some visitors (for example a mobile browser, visitors arriving from Google, or first visits). Conditional redirects like this are a known pattern of injected redirect spam on WordPress sites, and they would explain why a crawler sees a clean page. I have **not** confirmed this or any other cause. I never visited the destination.
- **A safe way to re-check on your own phone:** open the root URL on mobile data, then again from a Google search result. Write down the time and the domain in the address bar, then close the tab straight away. Don't tap anything on that page.
- **Why to raise it privately:** if the redirect is real, people searching for the studio may land on a scam storefront. That harms trust and search ranking. The studio's web or hosting contact should look into it.

## Content and UX issues (confirmed 27 Nov 2026)
1. The call to action on the About page still contains lorem-ipsum filler ("Viverra pharetra gravida tellus semper…").
2. **The Portfolio and Services images look like the theme's demo images.** The redesign uses them because you confirmed permission, but TBS should replace them with photos of its own projects. The files are named `interior-architect-gallery1–6.jpg` and `interior-architect-design1–4.jpg` and were uploaded in 2022/05. Every TBS brand file was uploaded in 2026/07. If these are demo images, the site shows no real TBS projects. **TBS needs to confirm.**
3. The Portfolio page gives no project names, locations, scope or captions. "shrinu vedula" is the alt text of `Shrinu-Vedula-1.png`, which sits under the heading "About Architect" beside the Shrinivas Vedulla testimonial. It is probably the client's photo for that testimonial, but that is **unconfirmed**. It is not a project title.
4. Three clients have testimonials: Diwesh Meshram (Services page; the photo file is spelled "Dewesh-Meshram"), Janardhan Patil (homepage, from your research) and Shrinivas Vedulla (Portfolio). The wording, spelling and permission to publish all need confirming.
5. Several claims are unsupported: "15+ years", "100% customized", "on-time project coordination" and "one of India's most trusted" (in the vision statement).
6. The footer shows Facebook, Twitter and YouTube labels with no visible links.
7. The copy is generic and section headings repeat. Nothing says what is delivered at each stage, or which work TBS does in-house and which goes to consultants.
8. The contact form is a generic WordPress form. It asks for neither project type nor location.
9. I could not verify the company-record lead (TBS Designers Studio Pvt Ltd, incorporated July 2026, at a different address). A web search found nothing to confirm it.

10. A file named `Gemini_Generated_Image_…png` is actually the Hotel SunRise N Resorts logo. The name suggests it was made with AI, so TBS should confirm it is the client's official logo.
11. The homepage shows logos for Aditya (Tata Motors), Hotel SunRise N Resorts and Infratech, but doesn't say how TBS relates to them. The concept labels them "Worked with"; TBS needs to confirm both that relationship and that it has permission to show the logos.
