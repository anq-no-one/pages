(() => {
  const campaigns = { ig: "piks-ig", instagram: "piks-ig", youtube: "piks-yt", yt: "piks-yt" };
  const referrers = { "instagram.com": "piks-ig", "l.instagram.com": "piks-ig", "www.youtube.com": "piks-yt", "m.youtube.com": "piks-yt" };
  const from = new URLSearchParams(location.search).get("utm_source");
  const referrer = document.referrer && new URL(document.referrer).hostname;
  const campaign = campaigns[from] || referrers[referrer] || sessionStorage.getItem("campaign");
  if (!campaign) return;
  sessionStorage.setItem("campaign", campaign);
  document.querySelectorAll('a[href*="ct=piks-site"]').forEach((link) => {
    link.href = link.href.replace("ct=piks-site", `ct=${campaign}`);
  });
})();
