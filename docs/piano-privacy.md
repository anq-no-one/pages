---
layout: legal
piano: true
title: Baby Piano privacy policy
permalink: /piano-privacy
---

# Baby Piano privacy policy

Baby Piano lets children play instruments and make music. Children can play without an account. The app does not show ads or track users, and it has no third-party analytics or advertising SDK.

## Settings on your device

Parent settings and game preferences stay in the app's storage on your device. Baby Piano does not request microphone access or precise location.

## Anonymous usage counts

From the first update after version 1.0.0, the App Store version of the app counts how the games are used, so that we can make them better for children. The app counts only these events:

- a game or a piece of content (an instrument, a song, a lullaby scene) is shown, picked, played or played again, with the total play time, the number of taps and coarse ranges for time and rounds;
- a round ends, with a coarse range for its time and its mistakes;
- a mistake or a pause of 20 seconds, and what the child did next;
- the child moves from one game to another;
- a play session ends, with its total time and a coarse range for its length.

The app adds each event to a total in memory and sends only those totals to our own server on Cloudflare Workers. Each total has an event name and values from a fixed list, the app version, a count, and the sum of play seconds and taps. The app sends no name, account, advertising identifier, device identifier, installation identifier, location, photo, voice, recording, or precise time.

The server rejects all data that is not on the fixed list. It does not record IP addresses or network headers, sets no cookies, and keeps no request logs. It adds the totals up per app version and day and deletes them after 90 days. Once a day, it passes those daily totals to our analytics provider, [PostHog](https://posthog.com/privacy) (EU), without a person profile. We use the totals only to improve the games. We do not sell them or use them for advertising.

A parent can turn this off at any time: open **Parent settings** after the parent check and turn off **Share anonymous usage counts**. The app then stops counting and discards counts that it did not send.

## Purchases

Apple handles payments. The app uses the purchase status from Apple to open paid activities and restore access. Purchase and restore controls are in the parent area. Apple manages the purchase history in your Apple Account.

## Other Piks apps

The app can request the Piks catalog and game icons from our content service. The service receives the technical network information needed to deliver a request, such as an IP address. The app makes these requests without cookies. An adult must pass a parent check before opening an App Store listing from this area.

## Contact

An adult can email [Piks support](mailto:anq.no.one@gmail.com) with a question about privacy. We use the email address and message you send to answer your request.
