# Findings

## Repository snapshot (2026-12-06)
Static marketing site for **만물상 PRO / 만물상네트워크**, a B2B marketplace for tools and industrial materials. Canonical domain: https://manmulsangnetwork.com

| File | Notes |
|------|-------|
| `index.html` (654 lines) | Main landing page. Tailwind via CDN, Noto Sans KR, Material Symbols. Sections: hero, multi-spec material search, 6-step order tracking, partner recruitment. Inline `<script>` at ~line 479. |
| `partner.html` (66 lines) | Supplier/partner onboarding page. Inline styles only, no Tailwind, so it looks different from `index.html`. |
| `robots.txt` | Allows everything; points to sitemap. |
| `sitemap.xml` | 2 URLs, `lastmod` 2025-02-23 (out of date). |

## Gaps / possible work items
- `partner.html`: "지금 바로 입점 신청하기" CTA is `href="#"` (form "준비 중").
- `partner.html`: 매출 시뮬레이터 is a placeholder with no calculator.
- `partner.html`: no OG tags, canonical, or favicon; visual style doesn't match `index.html`.
- `index.html`: Naver/Google site-verification meta tags are commented placeholders.
- `index.html`: logo link `href="#"` (line ~61).
- Tailwind Play CDN is not meant for production; a prebuilt CSS file would be better.
- `sitemap.xml` lastmod dates are stale.
- No README, build step, or deploy config in the repo.
