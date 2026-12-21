---
title: "Ecosystem and domains"
description: "Map of the Taaruf Universe layers, the roles of the four domains already owned, and the separation of the social and commercial realms."
versi: "26.2.000"
status: "draft"
---

## 1. Layers

| Layer | Role | Entity |
|---|---|---|
| Trust | Adab (Islamic etiquette) standard, policies, correction channel, claim standard, transparency reports | Non-profit foundation (L-012) |
| Identity and process | Profiles following the Taaruf Framework standard, View permission, Taaruf Room, companion dashboard, AI assistant | Main product |
| Knowledge | Articles, mini tools, community directory; source of the evidence corpus | Content arm |
| Partnership | Institutions, murabbi, communities, halal vendors; verified institution directory | Separate commercial entity |
| Trust engine | Record of verified claims | [Kredledger](kredledger.md) |
| Operations | Identity verification, boundary guards, sample review of conversations, support | Team |

## 2. Four domains

The following four domains are already owned. The roles below are the planned use; no services are running on them yet.

| Domain | Role | Entity |
|---|---|---|
| `taaruf.org` | Foundation, governance, standards, correction channel, Framework specification | Foundation |
| `taaruf.me` | Main product: profile, View permission, Taaruf Room, AI assistant | Product |
| `taaruf.xyz` | Knowledge: articles, educational tools, community directory | Content |
| `taaruf.co` | Partnership and commercial activity | Commercial entity |

Note: the role of `taaruf.org` in this design (foundation and standards) is narrower than in the initial domain decision notes ("community and non-profit product"). The community has been moved to `taaruf.xyz`. This change awaits a decision.

## 3. Cross-domain rules

1. **`taaruf.me` is not a general profile site** (DK-044). There are no searchable profile pages, no directory of people, and account pages are not indexed by search engines. Visitors without an account see only the product explanation.
2. **Separation of social and commercial** (DK-046). Sponsors, affiliates, and advertising exist only in the commercial realm and in public content. They are absent from profiles, the Taaruf Room, or AI answers. User data is never shared with partners.
3. **Trust badge on all domains**: "Part of Taaruf Universe, under the foundation" and a link to the standards page, so that visitors can trace who is responsible.
4. **One source of truth for standards.** The Framework specification, the adab standard, and the evidence corpus are published openly in the foundation's realm and referenced from the other domains.

## 4. What is deliberately absent

- Public or anonymous profiles that anyone can view (DK-044).
- People search pages, physical-trait filters, or rankings (DK-013, DK-023).
- Review or comment fields on profiles or companions (DK-042).
