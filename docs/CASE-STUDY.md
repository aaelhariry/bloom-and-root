# Bloom & Root | Choosing a plant for a real room

## Brief and evidence
Build a botanical shop that makes discovery enjoyable while helping visitors decide what suits their space. This is an independent frontend portfolio exercise. The scenarios, personas, commercial policies, reviews and brand story are fictional. No interviews, conversion data or usability studies informed the design.

## Problem and objectives
A person may love a plant in a photograph yet have no idea whether their room offers enough light. A gift buyer may know the recipient and occasion but have no flower names in mind. The design gives both people a route into a small catalog. Success would mean finding a plausible item, understanding its needs and predicting the final cost before ordering.

## Proposed audience and hypothetical personas
- Anika rents a Pune apartment. She has a cat, a bright window and ₹1,000 to spend. She starts with the quiz, compares the short list and checks care notes before saving a plant.
- Dev is buying a birthday gift from his phone. He starts with the gift finder, switches to loose flowers, builds a bouquet and checks the price after every change.

## Journey and information architecture
The homepage moves from a room scene to categories, popular products, collections and care stories. The shop groups indoor and outdoor plants, cut flowers, bouquets, planters and home decor. Search, favourites and bag sit alongside that hierarchy. The journal and care guide support decisions before and after purchase. Profile links back to history.

A typical shopping flow goes from a hotspot to quick view, full details, variant choice, bag and checkout. Checkout separates contact, address, delivery, simulated payment and review. Visitors can backtrack before placing an order. The confirmation records a local reference. Empty filters retain their controls so shoppers can widen the search.

## Visual system
Forest green #1B4332 anchors actions. Deep green #102D21 carries body text against ivory #F8F5EE. Beige and sage echo ceramics and foliage. Terracotta marks progress. The intended associations are warmth and calm, hypotheses to test with visitors. Cormorant Garamond gives display text a calligraphic shape, with italics drawing attention to one word. DM Sans keeps prices and form labels easy to scan.

## Interaction, motion and access
The hero keeps the text area clear while the scene and foreground foliage move at different speeds. GSAP controls scroll-linked movement. Lenis smooths desktop scroll, Motion handles panels and feedback, and Swiper supports touch browsing. Long horizontal sequences revert to manual scrolling on smaller screens. Reduced-motion settings suppress cinematic timelines. Native dialog focus handling, visible outlines, labelled controls, inline validation and text stock states support keyboard use.

On desktop the shopper can compare a grid beside filters. Narrow screens move filters into a drawer and stack imagery above controls. The mobile hero places text above the focal plant. The design trades continuous motion for predictable touch scrolling.

## Implementation challenges
Next.js and TypeScript share product identifiers across product routes, cards and recommendations. Delaying Zustand hydration keeps browser history out of the initial server render. Tailwind utilities handle small layouts while CSS manages fluid type and photography. React Hook Form and Zod validate the current step. Inventory is checked against the proposed whole bag because the same flower can appear in a bouquet and a regular line.

## Next evaluation
Run moderated tasks with novice plant owners and gift buyers. Record where they hesitate, how often filters return no matches and whether they can explain the delivery threshold. Audit with screen readers and Lighthouse on a deployed build. Replace synthetic images with high-resolution stock photography and verify species, dimensions and care claims before selling anything.