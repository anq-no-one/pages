---
layout: legal
piano: true
title: Piks Piano privacy policy
permalink: /piano-privacy
---

# Piks Piano privacy policy

Effective December 30, 2026.

Piks Piano lets children play instruments and make music. Children can play without an account. The app does not show ads or track users, and it has no third-party analytics or advertising SDK.

## Settings on your device

Parent settings and game preferences stay in the app's storage on your device. Piks Piano does not request microphone access or precise location.

## Anonymous usage counts

From the first update after version 1.0.0, the App Store version of the app counts how the games are used, so that we can make them better for children. The app counts these events, and from version 2.0.1 also those in "From version 2.0.1" below:

- a game or a piece of content (an instrument, a song, a lullaby scene) is shown, picked, played or played again, with the total play time, the number of taps and coarse ranges for time and rounds;
- a round ends, with a coarse range for its time and its mistakes;
- a mistake or a pause of 20 seconds, and what the child did next;
- the child moves from one game to another;
- a play session ends, with its total time and a coarse range for its length;
- from version 1.0.2: the launch intro is finished or skipped; the daily reminder is asked, allowed, refused or opened; the app is opened, from a reminder or not; each step of the offer for paid activities: shown, Buy or Restore tapped, the parent gate opened, passed, failed or cancelled, whether the child tried to solve the gate, and the purchase or restore result; the rating prompt is shown.

The app adds each event to a total (in memory before version 2.0.1, in its own storage from version 2.0.1) and sends only those totals to our own server on Cloudflare Workers. Each total has an event name and values from a fixed list, the app version, a count, and the sum of play seconds and taps. The app sends no name, account, advertising identifier, device identifier, installation identifier, location, photo, voice, recording, or precise time.

The server rejects all data that is not on the fixed list. It does not record IP addresses or network headers, sets no cookies, and keeps no request logs. It adds the totals up per app version and day and deletes them after 90 days. Once a day, it passes those daily totals, except the totals by device type, language, time and online state from version 2.0.1, to our analytics provider, [PostHog](https://posthog.com/privacy) (EU), without a person profile. We use the totals only to improve the games. We do not sell them or use them for advertising.

## Steps counted once per device

From version 1.0.2, the app keeps a small record in its own storage on the device: the day it was first opened, how many times it was opened, the total play time, and which of these steps the device has reached: installed, first game finished, offer seen, Buy tapped, parent gate passed, purchase made, opened again the next day, within the first week, or within the first month.

This record is not sent. When the device reaches a step for the first time, the app adds 1 to the daily total for that step, with the time since the first launch as a range (same day, next day, 2–7 days, 8–30 days, more than 30 days). When a purchase is made, the app adds 1 to a total with the number of sessions and the play time before it, both as coarse ranges. Some totals also carry that time range and which purchases are unlocked. These are the same daily totals as above, with no identifier, so we cannot link one device's steps to each other or to a person.

The record is deleted when the app is deleted.

## From version 2.0.1

- **Totals wait on the device.** The app saves its totals in its own storage until our server confirms that it has them. Each upload has a new random number. If the app has to repeat an upload, it sends the same number again, so that the server counts it once. The server keeps only a one-way hash of that number, for 90 days.
- **More about play.** The app also counts: the cards that are shown and picked, with a coarse screen position; how a visit to a game went (left at once, short, or longer), and whether it was the first try, one of the first ten, or a later one on this device; the first game and the most played game when the child comes back on another day; the time to the first game; visits that stopped because the app closed unexpectedly; the game played most before a purchase; and taps on Rate, Share and More Piks apps in the parent menu, and an App Store page of another Piks app that is shown.
- **On the device.** To count this, the on-device record also holds, for each game, the number of tries, the last day and the play time, and which game was the first. This record is not sent. It stays on the device until the app is deleted, and the app keeps it up to date also when a parent turns the counts off.
- **How the app is used in general.** Separate totals count play time by iPhone or iPad, by the first language set on the device, by part of the day, and by weekday or weekend, and count whether a session was online or offline. These totals stay on our own server and are deleted after 90 days. We do not pass them to PostHog or anyone else.
- **Questions in the introduction.** From version 2.0.1, on the first launch, the app asks the parent for the child's age (2, 3, 4 or 5+) and for the activities that the child likes. Both questions can be skipped. The answers stay on the device; the app uses the likes to choose what it offers first. For each answer, the app adds 1 to a daily total, such as "age 3: 40 times", and counts which steps of the introduction were reached. We cannot link an answer to a device, a child or another answer.
- **How long we keep totals.** Our server deletes its totals after 90 days. PostHog and our own reports keep the other daily totals (play, app opens, answers in the introduction, parent gate, reminders, offer and purchase steps) longer. They contain no identifier.

## Turning counts off

A parent can turn this off at any time: open **Parent settings** after the parent check and turn off **Share anonymous usage counts**. The app then stops counting and sending, and discards counts that it did not send. The on-device record above stays on the device until the app is deleted.

## Purchases

Apple handles payments. The app uses the purchase status from Apple to open paid activities and restore access. Every purchase and restore opens only after an adult passes the parent check. Apple manages the purchase history in your Apple Account.

## Other Piks apps

The app can request the Piks catalog and game icons from our content service. The service receives the technical network information needed to deliver a request, such as an IP address. The app makes these requests without cookies. An adult must pass a parent check before opening an App Store listing from this area.

## Contact

An adult can email [Piks support](mailto:anq.no.one@gmail.com) with a question about privacy. We use the email address and message you send to answer your request.
