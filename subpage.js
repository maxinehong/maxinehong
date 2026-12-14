// Back link on the project / work pages: if you came from the main site,
// step back in history so you land exactly where you were (no scrolling animation).
document.querySelectorAll('.back-link').forEach((a) => {
  a.addEventListener('click', (e) => {
    let fromHere = false;
    try { fromHere = document.referrer && new URL(document.referrer).origin === location.origin; } catch (_) {}
    if (fromHere && history.length > 1) {
      e.preventDefault();
      history.back();
    }
  });
});
