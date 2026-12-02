import { env } from 'cloudflare:workers';
// Installers are stored as assets of one GitHub release (GITHUB_RELEASE_TAG in GITHUB_REPO).
// Release records keep the asset's public download URL; /api/download redirects there.
const API = 'https://api.github.com', UPLOADS = 'https://uploads.github.com';
// Cloudflare's free plan rejects request bodies over 100 MB; larger installers use scripts/publish-release.mjs.
export const WEB_UPLOAD_LIMIT = 95 * 1024 * 1024;
function headers(extra: Record<string, string> = {}) {
 if (!env.GITHUB_TOKEN || !env.GITHUB_REPO || !env.GITHUB_RELEASE_TAG) throw new Error('GitHub release storage is not configured.');
 return { Authorization: 'Bearer ' + env.GITHUB_TOKEN, Accept: 'application/vnd.github+json', 'User-Agent': 'iris-release-desk', 'X-GitHub-Api-Version': '2022-11-28', ...extra };
}
async function release() {
 const response = await fetch(`${API}/repos/${env.GITHUB_REPO}/releases/tags/${env.GITHUB_RELEASE_TAG}`, { headers: headers() });
 if (!response.ok) throw new Error('The GitHub download release is unavailable.');
 return await response.json() as { id: number, assets: { name: string }[] };
}
/** A file name not yet used in the download release. */
export async function assetName(version: string, id: string, windows: boolean) {
 const name = windows ? `Iris-Windows-${version.replace(/^windows-/, '')}-Setup.exe` : `Iris-${version}.dmg`;
 const taken = new Set((await release()).assets.map(asset => asset.name));
 return taken.has(name) ? name.replace(/(\.[a-z]+)$/, `-${id.slice(0, 8)}$1`) : name;
}
/** Streams the request body to GitHub. Returns the asset id and public download URL. */
export async function uploadAsset(name: string, body: ReadableStream, size: number, contentType: string) {
 const { id } = await release();
 const stream = new FixedLengthStream(size);
 const piping = body.pipeTo(stream.writable);
 const response = await fetch(`${UPLOADS}/repos/${env.GITHUB_REPO}/releases/${id}/assets?name=${encodeURIComponent(name)}`, { method: 'POST', headers: headers({ 'Content-Type': contentType, 'Content-Length': String(size) }), body: stream.readable });
 await piping.catch(() => {});
 if (response.status !== 201) {
  const text = await response.text().catch(() => '');
  let detail = text.slice(0, 200);
  try { detail = (JSON.parse(text) as { message?: string }).message ?? detail; } catch {}
  throw new Error('GitHub did not accept the installer (HTTP ' + response.status + (detail ? ': ' + detail : '') + ').');
 }
 const asset = await response.json() as { id: number, size: number, browser_download_url: string };
 if (asset.size !== size) { await deleteAsset(asset.id); throw new Error('Upload part size did not match. Please retry.'); }
 return { assetId: asset.id, url: asset.browser_download_url };
}
export async function deleteAsset(assetId: number | string) {
 await fetch(`${API}/repos/${env.GITHUB_REPO}/releases/assets/${assetId}`, { method: 'DELETE', headers: headers() });
}
/** Reads a byte range of a published asset (GitHub's download host honours Range). */
export async function readRange(url: string, offset: number, length: number) {
 const response = await fetch(url, { headers: { Range: `bytes=${offset}-${offset + length - 1}`, 'User-Agent': 'iris-release-desk' } });
 return response.status === 206 ? new Uint8Array(await response.arrayBuffer()) : new Uint8Array();
}
