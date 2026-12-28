const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

/** 問い合わせページのURL。いまのURLに付いているUTMを引き継ぐ */
export function contactHref(search: string = window.location.search): string {
  const current = new URLSearchParams(search);
  const next = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = current.get(key);
    if (value) next.set(key, value);
  }
  const query = next.toString();
  return query ? `/contact.html?${query}` : '/contact.html';
}
