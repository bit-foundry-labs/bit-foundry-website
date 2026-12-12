const queries = Object.freeze({
  ecology: 'ecological network resilience disturbance recovery',
  computing: 'distributed systems fault tolerance correlated failures',
  control: 'control system stability disturbance rejection',
});
const cache = new Map(); // Per-instance only; not a production rate limiter.

export function normalizeWorks(results) {
  const seen = new Set();
  return results.flatMap((work) => {
    if (!work || typeof work !== 'object' || typeof work.id !== 'string' ||
        !/^https:\/\/openalex\.org\/W\d+$/.test(work.id) ||
        typeof work.display_name !== 'string' || !work.display_name.trim() || seen.has(work.id)) return [];
    seen.add(work.id);
    return [{ id: work.id, title: work.display_name, doi: typeof work.doi === 'string' && /^https:\/\/doi\.org\/10\.\d{4,9}\/\S+$/i.test(work.doi) ? work.doi : null,
      year: Number.isInteger(work.publication_year) ? work.publication_year : null,
      type: typeof work.type === 'string' ? work.type : null }];
  });
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const territory = req.query?.territory;
  if (typeof territory !== 'string' || !Object.hasOwn(queries, territory)) return res.status(400).json({ error: 'Unknown territory' });
  if (!process.env.OPENALEX_API_KEY) return res.status(503).json({ error: 'Research provider not configured' });
  const cached = cache.get(territory);
  if (cached && Date.now() - cached.time < 3600000) {
    res.setHeader('Cache-Control', 'public, s-maxage=3600');
    return res.status(200).json(cached.data);
  }
  try {
    const url = new URL('https://api.openalex.org/works');
    url.search = new URLSearchParams({ search: queries[territory], per_page: '8', select: 'id,doi,display_name,publication_year,type' }).toString();
    const response = await fetch(url, { headers: { Authorization: 'Bearer ' + process.env.OPENALEX_API_KEY }, signal: AbortSignal.timeout(9000) });
    if (!response.ok) return res.status(response.status === 429 ? 429 : 502).json({ error: 'Research provider unavailable' });
    const body = await response.json();
    if (!body || !Array.isArray(body.results)) throw new Error('Invalid provider response');
    const data = { query: queries[territory], retrieved: new Date().toISOString(), works: normalizeWorks(body.results) };
    cache.set(territory, { time: Date.now(), data });
    res.setHeader('Cache-Control', 'public, s-maxage=3600');
    return res.status(200).json(data);
  } catch {
    return res.status(502).json({ error: 'Research provider unavailable' });
  }
}
