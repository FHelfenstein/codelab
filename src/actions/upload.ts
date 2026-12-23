'use server';
/*
const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const CLOUDFLARE_ACCESS_ID = process.env.CLOUDFLARE_ACCESS_ID;
const CLOUDFLARE_ACCESS_KEY = process.env.CLOUDFLARE_ACCESS_KEY;
const CLOUDFLARE_R2_BUCKET_NAME = process.env.CLOUDFLARE_R2_BUCKET_NAME;
const CLOUDFLARE_FILE_BASE_PATH = process.env.CLOUDFLARE_FILE_BASE_PATH;

if (
  !CLOUDFLARE_ACCOUNT_ID ||
  !CLOUDFLARE_ACCESS_ID ||
  !CLOUDFLARE_ACCESS_KEY ||
  !CLOUDFLARE_R2_BUCKET_NAME ||
  !CLOUDFLARE_FILE_BASE_PATH
) {
  throw new Error('Cloudflare credentials are not set');
}
*/

export const deleteFile = async (url: string) => {
  // TODO: Implementar o deleteFile
  console.log('SERVER ACTION - Implementar o deleteFile: ', url);
};
