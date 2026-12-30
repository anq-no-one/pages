---
layout: legal
kids_games: true
title: "Piks Games Privacy Policy"
description: How Piks Games handles data.
---

# Piks Games Privacy Policy

Effective December 30, 2026.

## The app

Piks Games does not collect personal data or require an account. The app has no ads, no tracking, and no third-party analytics or advertising SDK.

The app saves game progress and preferences on your device. You can remove this local data by deleting the app. Games can be played offline.

## Anonymous usage counts

From version 1.0, the App Store version of the app counts how the games are used, so that we can make them better for children. The app counts these events, and from version 1.2.2 also those in "From version 1.2.2" below:

- a game is opened, with coarse ranges for play time and finished rounds;
- a mistake in a game, and what the child did next;
- the reward screen is shown, and the button that was tapped;
- a locked game is tapped, the Full Version offer is shown or closed;
- the parent gate result, and the purchase result;
- a play session starts or ends, with a coarse length range;
- from version 1.0.1: which games are shown in the catalog and which one is picked, with a coarse screen position; a game or a game variant is played, finished or played again, with the total play time and the number of moves; a round ends, with coarse ranges for its time and mistakes; a pause of 20 seconds, and what the child did next; the child moves from one game to another;
- the daily reminder permission result, and a reminder is opened;
- from version 1.0.3: the launch intro is finished or skipped; the daily reminder is asked, allowed, refused or opened; the app is opened, from a reminder or not; each step of the Full Version offer: shown, Buy or Restore tapped, the parent gate opened, passed, failed or cancelled, whether the child tried to solve the gate, and the purchase or restore result; the rating prompt is shown.

The app adds each event to a total (in memory before version 1.2.2, in its own storage from version 1.2.2) and sends only those totals to our own server on Cloudflare Workers. Each total has an event name from a fixed list, fixed values such as the game number or the variant name, the app version, a count, and, for play events, the sum of play seconds and moves across all the plays it counts. The app sends no name, account, advertising identifier, device identifier, installation identifier, location, photo, voice, or precise time.

The server rejects all data that is not on the fixed list. It does not record IP addresses or network headers, sets no cookies, and keeps no request logs. It adds the totals up per app version and day and deletes them after 90 days. Once a day, it passes those daily totals, except the totals by device type, language, time and online state from version 1.2.2, to our analytics provider, [PostHog](https://posthog.com/privacy) (EU), without a person profile. We use the totals only to improve the games. We do not sell them or use them for advertising.

## Steps counted once per device

From version 1.0.3, the app keeps a small record in its own storage on the device: the day it was first opened, how many times it was opened, the total play time, and which of these steps the device has reached: installed, first game finished, offer seen, Buy tapped, parent gate passed, purchase made, opened again the next day, within the first week, or within the first month.

This record is not sent. When the device reaches a step for the first time, the app adds 1 to the daily total for that step, with the time since the first launch as a range (same day, next day, 2–7 days, 8–30 days, more than 30 days). When a purchase is made, the app adds 1 to a total with the number of sessions and the play time before it, both as coarse ranges. Some totals also carry that time range and whether the Full Version is unlocked. These are the same daily totals as above, with no identifier, so we cannot link one device's steps to each other or to a person.

The record is deleted when the app is deleted.

## From version 1.2.2

- **Totals wait on the device.** The app saves its totals in its own storage until our server confirms that it has them. Each upload has a new random number. If the app has to repeat an upload, it sends the same number again, so that the server counts it once. The server keeps only a one-way hash of that number, for 90 days.
- **More about play.** The app also counts: the cards that are shown and picked, with a coarse screen position; how a visit to a game went (left at once, short, or longer), and whether it was the first try, one of the first ten, or a later one on this device; the first game and the most played game when the child comes back on another day; the time to the first game; visits that stopped because the app closed unexpectedly; the game played most before a purchase; and taps on Rate, Share and More Piks apps in the parent menu, and an App Store page of another Piks app that is shown.
- **On the device.** To count this, the on-device record also holds, for each game, the number of tries, the last day and the play time, and which game was the first. This record is not sent. It stays on the device until the app is deleted, and the app keeps it up to date also when a parent turns the counts off.
- **How the app is used in general.** Separate totals count play time by iPhone or iPad, by the first language set on the device, by part of the day, and by weekday or weekend, and count whether a session was online or offline. These totals stay on our own server and are deleted after 90 days. We do not pass them to PostHog or anyone else.
- **Questions in the introduction.** From version 1.2.2, on the first launch, the app asks the parent for the child's age (2, 3, 4 or 5+) and for the topics that the child likes. Both questions can be skipped. The answers stay on the device; the app uses the likes to choose what it offers first. For each answer, the app adds 1 to a daily total, such as "age 3: 40 times", and counts which steps of the introduction were reached. We cannot link an answer to a device, a child or another answer.
- **How long we keep totals.** Our server deletes its totals after 90 days. PostHog and our own reports keep the other daily totals (play, app opens, answers in the introduction, parent gate, reminders, offer and purchase steps) longer. They contain no identifier.

## Turning counts off

A parent can turn this off at any time: tap **Parents**, solve the parent gate, and turn off **Share anonymous usage counts**. The app then stops counting and sending, and discards counts that it did not send. The on-device record above stays on the device until the app is deleted.

## Other Piks apps

The app can download the list and pictures of our other apps from our own server. The server receives the technical network information needed to deliver a request, such as an IP address, and does not record it. The app makes these requests without cookies. An adult must pass the parent check before an App Store page opens.

## Purchases and ratings

Apple processes app downloads, payments, restores, and ratings. The app asks Apple to verify a purchase before it opens the games. The app does not receive your payment card details. See [Apple’s Privacy Policy](https://www.apple.com/legal/privacy/).

## Support

If you email us, we use your address and message to reply and resolve the issue. Please leave out your child’s name and other personal information. To ask a privacy question or request deletion of your support correspondence, email [anq.no.one@gmail.com](mailto:anq.no.one@gmail.com).

See also [Terms of Use]({{ '/kids-games-terms' | relative_url }}) and [Support]({{ '/kids-games-support' | relative_url }}).
