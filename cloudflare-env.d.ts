declare namespace Cloudflare { interface Env {
 FISH_API_KEY?: string; FISH_SECONDARY_API_KEY?: string; FISH_VOICE_ID?: string;
 DB?: D1Database; BUCKET?: R2Bucket;
 ADMIN_EMAIL?: string; GOOGLE_CLIENT_ID?: string; GOOGLE_CLIENT_SECRET?: string; GOOGLE_REDIRECT_URI?: string; SESSION_SECRET?: string;
} }
