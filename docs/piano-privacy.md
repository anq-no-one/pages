---
layout: legal
piano: true
title: Piks Piano privacy policy
permalink: /piano-privacy
---

# Piks Piano privacy policy

Piks Piano lets children play instruments and make music. Children can play without an account. The app does not show ads or track users, and it has no third-party analytics or advertising SDK.

## Settings on your device

Parent settings and game preferences stay in the app's storage on your device. Piks Piano does not request microphone access or precise location.

## Anonymous usage counts

From the first update after version 1.0.0, the App Store version of the app counts how the games are used, so that we can make them better for children. The app counts only these events:

- a game or a piece of content (an instrument, a song, a lullaby scene) is shown, picked, played or played again, with the total play time, the number of taps and coarse ranges for time and rounds;
- a round ends, with a coarse range for its time and its mistakes;
- a mistake or a pause of 20 seconds, and what the child did next;
- the child moves from one game to another;
- a play session ends, with its total time and a coarse range for its length;
- from version 1.0.2: the launch intro is finished or skipped; the daily reminder is asked, allowed, refused or opened; the app is opened, from a reminder or not; each step of the offer for paid activities: shown, Buy or Restore tapped, the parent gate opened, passed, failed or cancelled, whether the child tried to solve the gate, and the purchase or restore result; the rating prompt is shown.

The app adds each event to a total in memory and sends only those totals to our own server on Cloudflare Workers. Each total has an event name and values from a fixed list, the app version, a count, and the sum of play seconds and taps. The app sends no name, account, advertising identifier, device identifier, installation identifier, location, photo, voice, recording, or precise time.

The server rejects all data that is not on the fixed list. It does not record IP addresses or network headers, sets no cookies, and keeps no request logs. It adds the totals up per app version and day and deletes them after 90 days. Once a day, it passes those daily totals to our analytics provider, [PostHog](https://posthog.com/privacy) (EU), without a person profile. We use the totals only to improve the games. We do not sell them or use them for advertising.

## Steps counted once per device

From version 1.0.2, the app keeps a small record in its own storage on the device: the day it was first opened, how many times it was opened, the total play time, and which of these steps the device has reached: installed, first game finished, offer seen, Buy tapped, parent gate passed, purchase made, opened again the next day, within the first week, or within the first month.

This record is not sent. When the device reaches a step for the first time, the app adds 1 to the daily total for that step, with the time since the first launch as a range (same day, next day, 2–7 days, 8–30 days, more than 30 days). When a purchase is made, the app adds 1 to a total with the number of sessions and the play time before it, both as coarse ranges. Some totals also carry that time range and which purchases are unlocked. These are the same daily totals as above, with no identifier, so we cannot link one device's steps to each other or to a person.

The record is deleted when the app is deleted.

## Turning counts off

A parent can turn this off at any time: open **Parent settings** after the parent check and turn off **Share anonymous usage counts**. The app then stops counting and sending, and discards counts that it did not send. The on-device record above stays on the device until the app is deleted.

## Purchases

Apple handles payments. The app uses the purchase status from Apple to open paid activities and restore access. Every purchase and restore opens only after an adult passes the parent check. Apple manages the purchase history in your Apple Account.

## Other Piks apps

The app can request the Piks catalog and game icons from our content service. The service receives the technical network information needed to deliver a request, such as an IP address. The app makes these requests without cookies. An adult must pass a parent check before opening an App Store listing from this area.

## Contact

An adult can email [Piks support](mailto:anq.no.one@gmail.com) with a question about privacy. We use the email address and message you send to answer your request.
