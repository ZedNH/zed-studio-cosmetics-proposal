export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const targetUrl = String(body.url || '').trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      res.status(400).json({ error: 'Invalid URL' });
      return;
    }

    // 1. Try is.gd (~22 characters)
    try {
      const r1 = await fetch(
        `https://is.gd/create.php?format=simple&url=${encodeURIComponent(targetUrl)}`,
        { headers: { 'User-Agent': 'ZEDStudioProposal/1.0' } }
      );
      const t1 = (await r1.text()).trim();
      if (r1.ok && /^https?:\/\/is\.gd\//i.test(t1)) {
        res.status(200).json({ shortUrl: t1 });
        return;
      }
    } catch {
      // fall through to TinyURL
    }

    // 2. Fallback to TinyURL (~27 characters)
    try {
      const r2 = await fetch(
        `https://tinyurl.com/api-create.php?url=${encodeURIComponent(targetUrl)}`,
        { headers: { 'User-Agent': 'ZEDStudioProposal/1.0' } }
      );
      const t2 = (await r2.text()).trim();
      if (r2.ok && /^https?:\/\/tinyurl\.com\//i.test(t2)) {
        res.status(200).json({ shortUrl: t2 });
        return;
      }
    } catch {
      // fall through to original URL
    }

    res.status(200).json({ shortUrl: targetUrl });
  } catch {
    res.status(500).json({ error: 'Failed to shorten URL' });
  }
}
