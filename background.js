const CHROME_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

browser.webRequest.onBeforeSendHeaders.addListener(
  (details) => {
    const headers = details.requestHeaders.map((header) => {
      if (header.name.toLowerCase() === "user-agent") {
        return { name: header.name, value: CHROME_UA };
      }
      return header;
    });
    return { requestHeaders: headers };
  },
  { urls: ["*://*.snapchat.com/*"] },
  ["blocking", "requestHeaders"]
);
