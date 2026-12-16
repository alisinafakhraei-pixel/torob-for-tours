# Torob for Tours

📧 **alisina.fakhraei@gmail.com** · 🌐 **Live demo: [torob-for-tours.vercel.app](https://torob-for-tours.vercel.app)**

A Torob-style comparison marketplace for weekend tours in Iran. Instead of scrolling dozens of agency posts with misleading "from" prices, you pick a tour (summit, hike, desert, chill, forest), compare every agency that runs it side by side with the real price for your party, trust KPIs and verified-trip reviews, and see which one is the best pick and why.
Built for Torob's AI Product Engineer challenge. All tours, agencies, prices and reviews are sample data.

## About me

**Sina Fakhraei**, Product Builder | B2B SaaS & Fintech | Growth, Activation & Retention | AI-powered Products

- Product Manager at **Formaloo**, a no-code platform used by 25,000+ businesses
- Product Marketing Manager at **blu Pay**
- Product Management Bootcamp Teaching Assistant at **Diginext Academy**
- Partnerships Manager at **TEDxTehran**
- Sharif University of Technology

🔗 [LinkedIn](https://www.linkedin.com/in/alisina-fakhraei/) · [Personal website](https://alisinafakhraei.site/)

---

## Project details

A weekend-tour marketplace for Tehran: compare tours (summit, hike, desert, chill, forest) and the agencies that run them, with the real price for your party and agency trust KPIs.

Persian (RTL), Jalali dates. Next.js 15 + TypeScript + Tailwind, deployed on Vercel.

## What is real and what is sample
- All tours, agencies, prices, reviews and KPIs are SAMPLE data written for this demo. Agency names are fictional.
- Photos are free Unsplash images used as stand-ins. They are downloaded at build time (`scripts/fetch-photos.mjs`). If a download fails, an illustration shows instead.

## How it works
- `lib/logic.ts`: tour and agency data, party-price math (adults x adult price + kids x kid price), filters, fair-price badges, agency KPIs and ranking.
- `components/App.tsx`: home, tour detail, compare. Generated from the design prototype.
- Agency "best pick" = 28% price, 32% satisfaction, 20% transparency, 15% on-time, 5% experience, minus penalties for risk flags (no insurance, early departure, unknown or hard cancellation).
- Trust score = 50% satisfaction + 25% experience (past similar trips) + 25% agency transparency.

## Run
```
npm install
npm run dev
```

## Known gaps
- `lib/logic.ts` is `@ts-nocheck` (ported from the prototype); typing it is a follow-up.
- No backend yet: no live offers, no booking, no review upload.

## Photo credits
Stand-in photos from [Unsplash](https://unsplash.com) (Unsplash License), downloaded at build time and not stored in this repo:
- [Photo `Fn27DlI8bZ8`](https://unsplash.com/photos/Fn27DlI8bZ8) by Julian Timmerman
- [Photo `-E7dpukTajA`](https://unsplash.com/photos/-E7dpukTajA) by LLX Visuals
- [Photo `zO0le9E7Ono`](https://unsplash.com/photos/zO0le9E7Ono) by Benjamin Chambon
- [Photo `T7K4aEPoGGk`](https://unsplash.com/photos/T7K4aEPoGGk) by Pietro De Grandi
- [Photo `ZG-1sjLtvd0`](https://unsplash.com/photos/ZG-1sjLtvd0) by Tourism and Events Queensland

The photos do not show the actual tours.
