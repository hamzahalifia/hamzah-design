const DEFAULT_CMS_BASE = 'https://hamzah-design-cms.vercel.app';
const DEFAULT_CMS_API_BASE = `${DEFAULT_CMS_BASE}/api`;

export function sanitizeCmsUrl(url = '') {
  if (!url) return '';
  return String(url).replace(/https?:\/\/hamzah-design-cms\.onrender\.com/g, DEFAULT_CMS_BASE);
}

const RAW_CMS_API_BASE = import.meta.env.PUBLIC_PAYLOAD_API_URL || DEFAULT_CMS_API_BASE;
export const CMS_API_BASE = sanitizeCmsUrl(RAW_CMS_API_BASE) || DEFAULT_CMS_API_BASE;

const RAW_CMS_BASE =
  import.meta.env.PUBLIC_PAYLOAD_BASE_URL ||
  (CMS_API_BASE ? CMS_API_BASE.replace(/\/api\/?$/, '') : DEFAULT_CMS_BASE);
export const CMS_BASE = sanitizeCmsUrl(RAW_CMS_BASE) || DEFAULT_CMS_BASE;

export const R2_ENDPOINT = import.meta.env.PUBLIC_R2_ENDPOINT || '';
const R2_BUCKET = import.meta.env.PUBLIC_R2_BUCKET || '';

export function trimSlashes(value = '') {
  return value.replace(/^\/+|\/+$/g, '');
}

function joinUrlSegments(...segments) {
  const filtered = segments.filter(Boolean).map((segment, index) => {
    if (index === 0) return String(segment).replace(/\/+$/g, '');
    return trimSlashes(String(segment));
  });
  return filtered.join('/');
}

export function buildR2MediaUrl(pathOrFilename) {
  if (!R2_ENDPOINT || !pathOrFilename) return null;

  const endpoint = R2_ENDPOINT.replace(/\/+$/g, '');
  const cleanedPath = trimSlashes(String(pathOrFilename));
  const normalizedBucket = trimSlashes(R2_BUCKET);

  if (!normalizedBucket) return `${endpoint}/${cleanedPath}`;
  if (endpoint.endsWith(`/${normalizedBucket}`)) return `${endpoint}/${cleanedPath}`;

  return joinUrlSegments(endpoint, normalizedBucket, cleanedPath);
}

export function extractMediaFilename(url) {
  if (!url) return null;
  const pathname = url.startsWith('http') ? new URL(url).pathname : url;
  const filename = pathname.split('/').filter(Boolean).pop();
  return filename ? decodeURIComponent(filename) : null;
}
