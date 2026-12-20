---
layout: legal
kids_games: true
title: "Baby Games for Kids: Piks Privacy Policy"
description: How Baby Games for Kids: Piks handles data.
---

# Baby Games for Kids: Piks Privacy Policy

Effective December 20, 2026.

## The app

Baby Games for Kids: Piks does not collect personal data or require an account. The app has no ads, no tracking, and no third-party analytics or advertising SDK.

The app saves game progress and preferences on your device. You can remove this local data by deleting the app. Games can be played offline.

## Anonymous usage counts

From version 1.0, the App Store version of the app counts how the games are used, so that we can make them better for children. The app counts only these events:

- a game is opened, with coarse ranges for play time and finished rounds;
- a mistake in a game, and what the child did next;
- the reward screen is shown, and the button that was tapped;
- a locked game is tapped, the Full Version offer is shown or closed;
- the parent gate result, and the purchase result;
- a play session starts or ends, with a coarse length range;
- from version 1.0.1: which games are shown in the catalog and which one is picked, with a coarse screen position; a game or a game variant is played, finished or played again, with the total play time and the number of moves; a round ends, with coarse ranges for its time and mistakes; a pause of 20 seconds, and what the child did next; the child moves from one game to another;
- the daily reminder permission result, and a reminder is opened;
- from version 1.0.3: the launch intro is finished or skipped; the daily reminder is asked, allowed, refused or opened; the app is opened, from a reminder or not; each step of the Full Version offer: shown, Buy or Restore tapped, the parent gate opened, passed, failed or cancelled, whether the child tried to solve the gate, and the purchase or restore result; the rating prompt is shown.

The app adds each event to a total in memory and sends only those totals to our own server on Cloudflare Workers. Each total has an event name from a fixed list, fixed values such as the game number or the variant name, the app version, a count, and, for play events, the sum of play seconds and moves across all the plays it counts. The app sends no name, account, advertising identifier, device identifier, installation identifier, location, photo, voice, or precise time.

The server rejects all data that is not on the fixed list. It does not record IP addresses or network headers, sets no cookies, and keeps no request logs. It adds the totals up per app version and day and deletes them after 90 days. Once a day, it passes those daily totals to our analytics provider, [PostHog](https://posthog.com/privacy) (EU), without a person profile. We use the totals only to improve the games. We do not sell them or use them for advertising.

## Steps counted once per device

From version 1.0.3, the app keeps a small record in its own storage on the device: the day it was first opened, how many times it was opened, the total play time, and which of these steps the device has reached: installed, first game finished, offer seen, Buy tapped, parent gate passed, purchase made, opened again the next day, within the first week, or within the first month.

This record is not sent. When the device reaches a step for the first time, the app adds 1 to the daily total for that step, with the time since the first launch as a range (same day, next day, 2–7 days, 8–30 days, more than 30 days). When a purchase is made, the app adds 1 to a total with the number of sessions and the play time before it, both as coarse ranges. Some totals also carry that time range and whether the Full Version is unlocked. These are the same daily totals as above, with no identifier, so we cannot link one device's steps to each other or to a person.

The record is deleted when the app is deleted.

## Turning counts off

A parent can turn this off at any time: tap **Parents**, solve the parent gate, and turn off **Share anonymous usage counts**. The app then stops counting and sending, and discards counts that it did not send. The on-device record above stays on the device until the app is deleted.

## Purchases and ratings

Apple processes app downloads, payments, restores, and ratings. The app asks Apple to verify a purchase before it opens the games. The app does not receive your payment card details. See [Apple’s Privacy Policy](https://www.apple.com/legal/privacy/).

## Support

If you email us, we use your address and message to reply and resolve the issue. Please leave out your child’s name and other personal information. To ask a privacy question or request deletion of your support correspondence, email [anq.no.one@gmail.com](mailto:anq.no.one@gmail.com).

See also [Terms of Use]({{ '/kids-games-terms' | relative_url }}) and [Support]({{ '/kids-games-support' | relative_url }}).
