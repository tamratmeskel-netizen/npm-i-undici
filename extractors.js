import { request } from "undici";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120";

async function fetchHTML(url, referer = url) {
  const { body } = await request(url, {
    headers: {
      "user-agent": UA,
      referer
    },
    maxRedirections: 3
  });

  return body.text();
}

function findM3U8(text) {
  const match = text.match(/https?:\/\/[^"' ]+\.m3u8[^"' ]*/i);
  return match ? match[0] : null;
}

/* ===============================
   HOST EXTRACTORS
================================ */

export async function filemoon(url) {
  const html = await fetchHTML(url);
  return findM3U8(html);
}

export async function voe(url) {
  const html = await fetchHTML(url);
  const b64 = html.match(/sources\s*:\s*\[\s*{\s*file\s*:\s*atob\("(.+?)"\)/);
  if (b64) return Buffer.from(b64[1], "base64").toString();
  return findM3U8(html);
}

export async function vidplay(url) {
  const html = await fetchHTML(url);
  return findM3U8(html);
}

export async function mixdrop(url) {
  const html = await fetchHTML(url);
  return findM3U8(html);
}

export async function streamtape(url) {
  const html = await fetchHTML(url);
  return findM3U8(html);
}

export async function doodstream(url) {
  const html = await fetchHTML(url);
  return findM3U8(html);
}

export async function upstream(url) {
  const html = await fetchHTML(url);
  return findM3U8(html);
}

export async function vidhide(url) {
  const html = await fetchHTML(url);
  return findM3U8(html);
}

export async function streamwish(url) {
  const html = await fetchHTML(url);
  return findM3U8(html);
}

export async function speedfiles(url) {
  const html = await fetchHTML(url);
  return findM3U8(html);
}

/* ===============================
   ROUTER
================================ */

export const providers = [
  { name: "filemoon", match: /filemoon|moonplayer/, run: filemoon },
  { name: "voe", match: /voe\.|voe\-/, run: voe },
  { name: "vidplay", match: /vidplay|mcloud/, run: vidplay },
  { name: "mixdrop", match: /mixdrop/, run: mixdrop },
  { name: "streamtape", match: /streamtape/, run: streamtape },
  { name: "doodstream", match: /dood/, run: doodstream },
  { name: "upstream", match: /upstream/, run: upstream },
  { name: "vidhide", match: /vidhide/, run: vidhide },
  { name: "streamwish", match: /streamwish/, run: streamwish },
  { name: "speedfiles", match: /speedfiles/, run: speedfiles }
];

export async function extractM3U8(embedUrl) {
  const provider = providers.find(p => p.match.test(embedUrl));
  if (!provider) return null;

  try {
    return await provider.run(embedUrl);
  } catch {
    return null;
  }
}
