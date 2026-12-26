(function () {
  if (window.parent === window || !document.referrer) {
    return;
  }

  const referrer = new URL(document.referrer);
  if (referrer.origin === window.location.origin) {
    return;
  }

  const isProduction =
    referrer.origin === "https://dextery.dev" ||
    referrer.origin === "https://www.dextery.dev";
  const isLocal =
    referrer.protocol === "http:" &&
    (referrer.hostname === "localhost" || referrer.hostname === "127.0.0.1");
  if (!isProduction && !isLocal) {
    return;
  }

  const source = "dextery-preview-navigation";
  document.addEventListener(
    "click",
    function (event) {
      const element = event.target instanceof Element ? event.target : null;
      const anchor = element?.closest("a[href]");
      const button = element?.closest("[data-preview-href]");
      const href = anchor?.href ?? button?.getAttribute("data-preview-href");

      let url;
      if (href) {
        try {
          url = new URL(href, document.baseURI);
        } catch {
          // Invalid destinations use the same fallback as clicks without a link.
        }
      }

      if (url?.protocol === "mailto:" || url?.protocol === "tel:") {
        window.parent.postMessage({ source, type: "keep-native" }, referrer.origin);
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      const canOpenLink =
        (url?.protocol === "http:" || url?.protocol === "https:") &&
        !url.username &&
        !url.password;
      window.parent.postMessage(
        canOpenLink
          ? { source, type: "open-link", href: url.href }
          : { source, type: "open-site" },
        referrer.origin,
      );
    },
    true,
  );
  window.parent.postMessage({ source, type: "ready" }, referrer.origin);
})();
