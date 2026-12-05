<div align="center">

<img src="./docs/brand/readme-banner.jpg" alt="Travel Rescue — Try it in your browser" width="100%" />

# Travel Rescue · Public demo

**Runs on sample data with no account, no keys and no setup. The real backend is not included.**

![status](https://img.shields.io/badge/status-proof%20of%20concept-FF5A1F)
![role](https://img.shields.io/badge/role-Public%20demo-6B6862)

<a href="#the-idea-in-one-minute">The idea</a> · <a href="#the-storefront">The storefront</a> · <a href="#what-this-repository-is">This repository</a> · <a href="#the-full-product">The full product</a> · <a href="#ownership">Ownership</a>

</div>

> [!NOTE]
> **This is a proof of concept**, built end to end by one developer to show product and
> engineering range: 8 apps on one real-time backend, white-label from day one, in
> two brand editions. It is not a launched company. Cities, prices, reviews and brands on
> screen are samples.

## The idea in one minute

**The problem.** Millions of bags go astray every year, and the traveller standing at an
empty carousel has the same problem every time: nothing to wear tonight, nothing to brush
their teeth with, and a day of shopping ahead of them. The cause varies — the airline lost
it, it was stolen while they looked the other way, it went over the side of a boat — the
moment doesn't.

**The answer.** A sealed, ready-packed rescue kit — clothes in their size, new toiletries,
a charger, a bag — waiting at a café, hotel or locker nearby, or delivered, in about twenty
minutes. When the luggage turns up, they reseal the kit and drop it at any point and the
deposit comes back. Or they keep it and pay its full value. Nobody has to decide at the
worst moment of their trip.

**Why it can work.** Brands pay for a place in the kits, tier by tier — a captive,
high-intent customer opening their product at exactly the moment they need it. And the hard
part, a network of lockers and partner shops in every city, already exists: a luggage-storage
network could carry the kits on shelves it already has, for the same travellers.

## The storefront

The Travel Rescue website — how a traveller first meets the product. Four kit tiers, a booking flow
in the commerce style, built for phones first.

| Home | Four kit tiers |
|:---:|:---:|
| <img src="./docs/brand/site-home.png" width="420" alt="Travel Rescue home page" /> | <img src="./docs/brand/site-kits.png" width="420" alt="Travel Rescue kit tiers: Essentials, Comfort, Premium, Luxury" /> |
| **A kit page** | **On a phone** |
| <img src="./docs/brand/site-kit-page.png" width="420" alt="Travel Rescue Luxury Kit page" /> | <img src="./docs/brand/site-phone.png" width="200" alt="Travel Rescue home page on a phone" /> |

## What this repository is

A demonstration you can run in your own browser: the traveller's app, the marketing website and
the operator toolkit, on sample data — no account, no keys, no setup. Screenshots of the other
apps are below. The real-time backend that powers the live product is private and is not in
this repository.

## Run it

```bash
npm start            # the traveller's app → http://localhost:8080/
```

```bash
cd website           # or: cd operator-toolkit
npm install
npm run dev          # open the printed address
```

Everything runs on sample data; the only network requests are map tiles.

## The traveller's app

| Nearby rescue points | A rescue point | Choose dates | Booking |
|:-:|:-:|:-:|:-:|
| <img src="docs/screenshots/customer-home.png" width="190" alt="Map of nearby rescue points"> | <img src="docs/screenshots/customer-spot.png" width="190" alt="A rescue point"> | <img src="docs/screenshots/customer-dates.png" width="190" alt="Choose dates"> | <img src="docs/screenshots/customer-booking.png" width="190" alt="Booking"> |
| **Follow the sealed kit** | **Rate it** | **Notifications** | **16 languages** |
| <img src="docs/screenshots/customer-track.png" width="190" alt="Custody and seal trail"> | <img src="docs/screenshots/customer-rate.png" width="190" alt="Rating"> | <img src="docs/screenshots/customer-notifications.png" width="190" alt="Notifications"> | <img src="docs/screenshots/customer-languages.png" width="190" alt="Language picker"> |

Browse rescue points on a live map, build a kit (tier, size, how you get it, renting or keeping
each piece), check out, and follow the sealed kit through every hand-over.

## The other apps

**Rescue points** — hand-overs and returns with a seal check, walk-in rentals for someone who
lost their phone too, earnings.

<img src="docs/screenshots/partner-queue.png" width="190" alt="Rescue point queue"> <img src="docs/screenshots/partner-job.png" width="190" alt="Hand-over"> <img src="docs/screenshots/partner-walkin.png" width="190" alt="Walk-in rental">

**Couriers** — delivery and return legs, navigation, live location, pay per leg.

<img src="docs/screenshots/driver-queue.png" width="190" alt="Available legs"> <img src="docs/screenshots/driver-leg.png" width="190" alt="A leg"> <img src="docs/screenshots/driver-earnings.png" width="190" alt="Earnings">

**Servicers** — inspect returned kits, launder, repair or retire, reseal.

<img src="docs/screenshots/servicer-queue.png" width="190" alt="Returned kits"> <img src="docs/screenshots/servicer-job.png" width="190" alt="Inspection"> <img src="docs/screenshots/servicer-earnings.png" width="190" alt="Earnings">

**Admin and brand console** — reservations, fees and payouts, payments, white-label theme,
brand portal, markets, roles.

| <img src="docs/screenshots/admin-overview.png" width="410" alt="Overview"> | <img src="docs/screenshots/admin-reservations.png" width="410" alt="Reservations"> |
|:-:|:-:|
| <img src="docs/screenshots/admin-fees.png" width="410" alt="Fees and payouts"> | <img src="docs/screenshots/admin-white-label.png" width="410" alt="White-label theme"> |

**Operator toolkit** — revenue planner, data importer, handbook generator, theme studio (runs here).

| <img src="docs/screenshots/toolkit-revenue.png" width="410" alt="Revenue planner"> | <img src="docs/screenshots/toolkit-theme.png" width="410" alt="Theme studio"> |
|:-:|:-:|

Short screen recordings are in [`docs/videos/`](docs/videos/).

## The full product

The live product is eight apps on one real-time backend: the traveller's app you can try here,
an app for rescue points (cafés, hotels, lockers), a courier app, a servicing app for returned
kits, an admin and brand console, an internal operations console, an operator toolkit and the
marketing website — in two brand editions. Their source and backend are private.

## Ownership

© 2026 [plinkdev1](https://github.com/plinkdev1). All rights reserved. Shared for evaluation as a proof of concept;
no licence to use, copy or deploy it is granted without written permission. Brand names inside
the kits are fictional stand-ins. Payment-scheme and other third-party marks belong to their
owners and appear only to show accepted payment methods.
