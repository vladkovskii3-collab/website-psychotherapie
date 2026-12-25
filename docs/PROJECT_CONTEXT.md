# Project context — website for a psychotherapeutic practice

Last reconstructed: 2026-12-25  
Status: active project; M4 deployed but not accepted.

## 1. Goal and audience

Build a bilingual website for a psychologist's practice in Germany. The principal goal is to present and promote planned group psychotherapy. The primary audience is Russian-speaking people in Germany, including migrants from Ukraine and people from Russia. German-speaking visitors are also welcome.

This is a free first real web project for the developer's practice and portfolio. The developer is responsible for design, implementation and technical delivery.

## 2. Confirmed site scope

The site is expected to contain:
- psychologist profile and professional activity;
- group psychotherapy description;
- separate Russian-language and German-language group information;
- participation process and conditions, only when confirmed;
- phone and email contacts;
- later, a contact form that sends inquiries to email without permanent storage of inquiry content on the website.

Do not invent qualifications, services, testimonials, medical promises, prices, dates, therapy conditions or outcomes. Use source material confirmed by the psychologist.

## 3. Design programme

Twelve independent concepts are planned:
- M1–M4: Minimal;
- B1–B4: Brutalism;
- L1–L4: Lost Places.

The concepts must differ in visual language, composition and spatial logic, not only in color. Work one concept at a time.

Developed concepts:
- M1 — Minimal / Extended.
- M2 — Image / Nature / Form.
- M3 — Art Space / Wechselbild.
- M4 — Experimental Minimalism.

M4 is the active concept. Do not start M5 or B/L concepts until M4 is explicitly accepted.

## 4. M4 design brief

M4 is an independent editorial/architectural direction:
- oversized typography as a structural part of the layout;
- deliberate layering and asymmetry;
- geometric constructions and framing;
- architectural photography, light and material texture;
- restrained motion;
- no heavy 3D.

The first implementation uses a mineral off-white background, graphite text, cobalt blue and orange accents, Space Grotesk display typography and DM Sans body typography. This is an implementation record, not proof that the design succeeded.

The owner reviewed the published first implementation and considered it unsuccessful. M4 is **not accepted**. The next design task is to diagnose the actual visual shortcomings and redesign the page. Do not defend the first version merely because it was implemented or deployed.

## 5. Repository and deployment architecture — verified 2026-12-25

Repository: [website-psychotherapie](https://github.com/vladkovskii3-collab/website-psychotherapie)  
Default branch: `main`  
Current `main` head at reconstruction: `ea6d0d6a0e45340cbd27b8a5251fdd4bbd42fd42`.

Important distinction:
- `main` is the repository default branch and the trigger branch for GitHub Pages.
- `.github/workflows/pages.yml` on `main` checks out `design/m3-art-space` and uploads its `public/` directory.
- Therefore `design/m3-art-space` is the actual published website-content branch for the current Pages workflow.
- `design/m4-experimental-minimalism` is the isolated M4 working branch.
- The M4 HTML was copied to `public/sites/m4/index.html` on the deployment-source branch; the published M4 file blob SHA observed during reconstruction was `d332bf70d945d7cac5176d5920e042a3717c75fb`.
- M4 source file: `public/sites/m4/index.html`.
- M4 implementation passport: `docs/M4-EXPERIMENTAL-MINIMALISM.md` on the M4 working branch.
- Public M4 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/
- Public catalogue: https://vladkovskii3-collab.github.io/website-psychotherapie/

GitHub Actions:
- Pages workflow run #57, run ID `51814191617`, completed with conclusion `success` on 2026-12-25.
- This confirms deployment completed; it does not confirm visual quality, browser behavior or acceptance.

Other verified repository facts:
- The root `README.md` on `main` was only 94 bytes at reconstruction.
- Recursive tree inspection of `main` showed no root `AGENTS.md` and no `docs/` directory.
- Open PR #5 is an M3 PR from `design/m3-art-space` to `design/12-sites-gallery`; it is not an M4 PR and must not be mistaken for one.
- The existing workflow name still says “M1–M3” although its source branch now contains M4. This is a documentation inconsistency to review later; do not change the deployment workflow as part of this documentation setup.

## 6. Branch safety

Do not merge design branches wholesale into `main`. Do not change the deployment source or workflow without a separate plan and explicit authorization. Before changing any branch, inspect its current head and diff.

Documentation work is being prepared on a separate branch so the existing default/deployment trigger branch is not modified without review.

## 7. Visual references and user assets

The architectural images supplied in the 2026-12-25 conversation are design references only. They are not approved site assets. Do not copy, crop, edit, upload or embed them in M4 without explicit permission.

## 8. Current state and next actions

1. Establish and review the repository operating documentation.
2. Inspect the actual published M4 page and compare it with the agreed Experimental Minimalism brief and the owner's visual feedback.
3. Create a written defect diagnosis with evidence, prioritizing the mobile layout.
4. Propose a materially different M4 composition before implementation.
5. Implement only after the direction is clear; keep M4 isolated.
6. Run static checks, then real browser QA on mobile and desktop.
7. Verify deployment separately and obtain explicit owner acceptance.
8. Only after M4 acceptance may work move to M5.

## 9. Source links

- [Notion — main project page](https://app.notion.com/p/43f89dc36bd1816092faf84d0faf5f8f)
- [Notion — working page and development history](https://app.notion.com/p/44189dc36bd1818e9001dc59b28375a8)
- [GitHub repository](https://github.com/vladkovskii3-collab/website-psychotherapie)
- [Pages workflow](https://github.com/vladkovskii3-collab/website-psychotherapie/blob/main/.github/workflows/pages.yml)
- [M4 implementation branch](https://github.com/vladkovskii3-collab/website-psychotherapie/tree/design/m4-experimental-minimalism)
- [M4 published page](https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/)
