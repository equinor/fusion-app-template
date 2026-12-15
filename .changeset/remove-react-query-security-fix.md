---
"@equinor/basic": patch
---

Remove deprecated `react-query` v3 dependency and switch related-context fetching in `RelatedContextPage` to `@equinor/fusion-framework-react-router`'s `clientLoader`, resolving Dependabot alert #105 (`GHSA-c6wh-w8c3-cv3g` in transitive `glob@7.2.3`).
