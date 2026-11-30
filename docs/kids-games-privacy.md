---
layout: legal
kids_games: true
title: "Toddler Games: Piks Privacy Policy"
description: How Toddler Games: Piks handles data.
---

# Toddler Games: Piks Privacy Policy

Effective November 30, 2026.

## The app

Toddler Games: Piks does not collect personal data or require an account. The app has no ads, no tracking, and no third-party analytics or advertising SDK.

The app saves game progress and preferences on your device. You can remove this local data by deleting the app. Games can be played offline.

## Anonymous usage counts

From version 1.0, the App Store version of the app counts how the games are used, so that we can make them better for children. The app counts only these events:

- a game is opened, with coarse ranges for play time and finished rounds;
- a mistake in a game, and what the child did next;
- the reward screen is shown, and the button that was tapped;
- a locked game is tapped, the Full Version offer is shown or closed;
- the parent gate result, and the purchase result;
- a play session starts or ends, with a coarse length range;
- the daily reminder permission result, and a reminder is opened.

The app adds each event to a total in memory and sends only those totals to our own server on Cloudflare Workers. Each total has an event name from a fixed list, fixed values such as the game number, the app version, and a count. The app sends no name, account, advertising identifier, device identifier, installation identifier, location, photo, voice, or precise time.

The server rejects all data that is not on the fixed list. It does not record IP addresses or network headers, sets no cookies, and keeps no request logs. It adds the totals up per app version and day and deletes them after 90 days. Once a day, it passes those daily totals to our analytics provider, [PostHog](https://posthog.com/privacy) (EU), without a person profile. We use the totals only to improve the games. We do not sell them or use them for advertising.

A parent can turn this off at any time: tap **Parents**, solve the parent gate, and turn off **Share anonymous usage counts**. The app then stops counting and discards counts that it did not send.

## Purchases and ratings

Apple processes app downloads, payments, restores, and ratings. The app asks Apple to verify a purchase before it opens the games. The app does not receive your payment card details. See [Apple’s Privacy Policy](https://www.apple.com/legal/privacy/).

## Support

If you email us, we use your address and message to reply and resolve the issue. Please leave out your child’s name and other personal information. To ask a privacy question or request deletion of your support correspondence, email [anq.no.one@gmail.com](mailto:anq.no.one@gmail.com).

See also [Terms of Use]({{ '/kids-games-terms' | relative_url }}) and [Support]({{ '/kids-games-support' | relative_url }}).
