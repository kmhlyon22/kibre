/** Asset pointers stay authoritative; Vite bundles the referenced media locally. */
export function assetUrl(asset: { url: string }): string {
  return asset.url.replace(/^\/__l5e\/assets-v1\//, "/media/");
}