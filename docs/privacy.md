---
layout: legal
title: Privacy Policy
description: Privacy Policy for Kids Coloring Games 2–8.
---

# Privacy Policy for Kids Coloring Games 2–8

Last updated: December 29, 2026

Kids Coloring Games 2–8 is designed for children and families. We limit data collection to what is needed to operate, secure, and improve the app. We do not sell personal information, show third-party advertising, or track children across apps or websites.

## From version 2.3.13

- **Totals wait on the device.** The app saves its totals in its own storage until our server confirms that it has them. Each upload has a new random number. If the app has to repeat an upload, it sends the same number again, so that the server counts it once. The server keeps only a one-way hash of that number, for 90 days.
- **More about play.** The app also counts: the cards that are shown and picked, with a coarse screen position; how a visit to a picture or game went (left at once, short, or longer), and whether it was the first try, one of the first ten, or a later one on this device; which of coloring, Puzzle and Matching Pairs was the first and which was played most when the child comes back on another day; the time to the first picture or game; visits that stopped because the app closed unexpectedly; which of these three was played most before a purchase; and taps on Rate, Share and More Piks apps in the parent menu, and an App Store page of another Piks app that is shown.
- **On the device.** To count this, the on-device record also holds the number of tries and the last day for each picture theme or game, the play time of coloring, Puzzle and Matching Pairs, and which of these three was the first. This record is not sent. It stays on the device until the app is deleted, and the app keeps it up to date also when a parent turns the counts off.
- **How the app is used in general.** Separate totals count play time by iPhone or iPad, by the first language set on the device, by part of the day, and by weekday or weekend, and count whether a session was online or offline. These totals stay on our own server and are deleted after 90 days. We do not pass them to PostHog or anyone else.
- **How long we keep totals.** Our server deletes its totals after 90 days. PostHog and our own reports keep the other daily totals (play, app opens, answers in the introduction such as the age group, parent gate, reminders, offer and purchase steps) longer. They contain no identifier.

## Version 2.3.9 and Later

Versions 2.3.9 to 2.3.12 do not send phone or tablet or the app's display language. From version 2.3.9, the app also counts:
- the launch intro is finished or skipped; the daily reminder is asked, allowed, refused or opened; the app is opened, from a reminder or not;
- each step of the offer for Theme Packs and the Full Version: shown, Buy or Restore tapped, the parent gate opened, passed, failed or cancelled, whether the child tried to solve the gate, and the purchase or restore result;
- the rating prompt is shown.

The app keeps a small record in its own storage on the device: the day it was first opened, how many times it was opened, the total play time, and which of these steps the device has reached: installed, first picture or game finished, offer seen, Buy tapped, parent gate passed, purchase made, opened again the next day, within the first week, or within the first month.

This record is not sent. When the device reaches a step for the first time, the app adds 1 to the daily total for that step, with the days since the first launch as a range. When a purchase is made, the app adds 1 to a total with the number of sessions and the play time before it, both as coarse ranges. Some totals also carry the days-since-first-launch range and which purchases are unlocked (none, a Theme Pack, or the Full Version). These are the same daily totals as below, with no identifier, so we cannot link one device's steps to each other or to a person. Turning analytics off stops counting and sending; the on-device record stays on the device until the app is deleted.

## Version 2.1 and Later

Version 2.1 counts how the app is used so we can make it better for children. Unless a parent turns analytics off in Parent Settings, the app counts events such as:
- opening the app;
- opening a theme or a picture, finishing or leaving a picture, choosing a drawing tool, using Undo or Clear;
- starting and finishing Puzzle or Matching Pairs;
- onboarding answers (the child's age group and favorite themes);
- paywall and purchase steps, and parent gate results;
- sound and music settings;
- save errors.

From version 2.3.6, the app also counts how children play, so we can see which pictures and games they like and where they get stuck:
- which themes, pictures and games are shown on screen and which one is picked, with a coarse screen position;
- a picture, Puzzle or Matching Pairs is played, finished or played again, with the total play time, the number of strokes or moves, and coarse ranges for time and rounds; a picture is counted by its catalog name, and a game by its difficulty;
- a round ends, with a coarse range for its time and its mistakes;
- a mistake or a pause of 20 seconds, and what the child did next;
- the child moves from one picture or game to another, and the game that ends a session.

The app adds each event to a total (in memory before version 2.3.13, in its own storage from version 2.3.13) and sends only those totals, about once a minute, to our own server on Cloudflare Workers. The server rejects any data outside a fixed list of event names and values, does not record IP addresses or network headers, sets no cookies and keeps no request logs. It adds the totals up per app version and day, deletes them after 90 days, and once a day passes those daily totals, except the totals by device type, language, time and online state from version 2.3.13, to our analytics provider, PostHog (EU), without any person profile.

Each total carries only names and values from the fixed list, the app version, a count, and, for play events, the sum of play seconds and strokes or moves across all the plays it counts. Before version 2.3.9, the counts were grouped only into coarse buckets: days since first launch (same day, next day, 2–7, 8–30, 31+), phone or tablet, the app's display language, and session length ranges. The first-launch day used for the "days since first launch" bucket stays on the device; only the bucket is sent. Version 2.1 sends no advertising identifier, device identifier, installation identifier, user account, name, location, photos, drawings or precise time, and it does not track children across apps or websites. Turning analytics off stops counting immediately and discards counts not yet sent.

## Version 2.0

This section applies to Piks 2.0.x, including its TestFlight and App Review builds. The earlier-version section below continues to describe 1.x installations.

Version 2.0 sends no analytics, crash reports or usage events off the device. It has no analytics SDK, persistent analytics identifier, advertising identifier, user accounts or tracking across apps or websites. Small aggregate product counters may be held in memory; they are not written to storage, carry no user or device identifier, disappear when the app closes, and their network delivery is disabled. The parent analytics setting controls this local counting.

Children's artwork and progress stay on the device. We do not request a child's name, email, contacts, photos or location, and do not record screens, microphone audio or camera input.

Theme Packs and the Full Version are one-time purchases processed by Apple through StoreKit under Apple's privacy terms. The app verifies Apple-signed transactions locally to determine access. We do not receive payment-card details. Existing subscriptions remain recognized through their already-paid period; they do not become lifetime access.

## Versions Before 2.0

The following disclosures describe earlier app versions. Updating to version 2.0 stops the earlier analytics and subscription-record integrations. Parents may contact us about data previously sent by an earlier version.

## Data We Process

Unless a parent turns analytics off in Parent Settings, the app collects the following limited information for analytics and app operation:

- Product interactions, such as screens viewed, games played, coloring tools and color families used, session duration, app version, operating system version, device class (phone or tablet), and app language.
- Crash and error reports, such as the error type and the app code location where it happened.
- Purchase information, such as the product identifier, purchase or restore result, and subscription status. We do not receive payment-card details.
- A random identifier created by the app on first launch, so events from the same installation can be counted together. It is not derived from the device, is not shared with other apps, and is replaced if a parent resets it in Parent Settings or the app is reinstalled.

We do not request or collect a child's name, email address, contacts, photos, location, device identifiers, device model, advertising identifier, or IP-derived location. We do not record screens, audio, camera input, or artwork. Artwork is stored on the device unless a parent chooses to save or share it using Apple's system controls.

## How We Use Data

We use this information only to support the app's internal operations: understanding which features work well, diagnosing errors, improving usability, maintaining purchases, and preventing abuse. We do not use it for advertising, cross-app tracking, or building advertising profiles.

## Service Providers

We use [PostHog](https://posthog.com/privacy) as an analytics and crash reporting processor. Analytics data is sent to PostHog's European Union service and processed only on our behalf for the purposes described above. We disable IP geolocation, discard IP addresses, and disable user profiles, automatic device properties, feature flags, and session replay.

We use [RevenueCat](https://www.revenuecat.com/privacy) to keep subscription records. RevenueCat receives purchase receipts under its own random identifier, separate from the analytics identifier. Purchases are processed by Apple through StoreKit under Apple's privacy terms.

## Parent Controls and Choices

Anonymous analytics is on by default and its control is located behind the parent gate in Parent Settings. A parent can turn analytics off at any time, which stops new analytics from being sent and stops subscription records from the next app launch, and can reset the random identifier.

We do not create accounts or collect device or advertising identifiers, so analytics events are not linked to a child's identity. Contact us with any privacy or retention request.

## Children's Privacy

Kids Coloring Games 2–8 is intended for children. The limited usage information described above is used solely to support the app's internal operations. We do not knowingly collect personal information from children for advertising, profiling, or sale. If you believe a child provided personal information to us, contact us and we will delete it.

## Data Retention and Security

We retain analytics only for as long as reasonably necessary to operate and improve the app, meet legal obligations, and resolve disputes. We use reasonable technical and organizational safeguards, but no transmission or storage system can be guaranteed completely secure.

## Changes

We may update this policy when the app or legal requirements change. The date at the top shows the latest revision.

## Contact

For privacy questions or deletion requests, contact: anq.no.one@gmail.com
