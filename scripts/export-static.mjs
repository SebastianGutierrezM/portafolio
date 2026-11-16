// Builds a static copy of the site in out/ and zips it as deploy/sgutierrez-site.zip for Hostinger.
// Usage: npm run export   (optional: SITE_URL=https://example.com npm run export)
import { execFileSync, execSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const siteUrl = process.env.SITE_URL ?? "https://sgutierrez.co";
const proxy = path.join(root, "proxy.ts");
const parked = path.join(root, "proxy.ts.export-off");

// proxy.ts (the "/" → /es or /en redirect) can't exist in a static export; park it during the build.
if (existsSync(proxy)) renameSync(proxy, parked);
try {
  rmSync(path.join(root, "out"), { recursive: true, force: true });
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1", NEXT_PUBLIC_SITE_URL: siteUrl },
  });
} finally {
  if (existsSync(parked)) renameSync(parked, proxy);
}

const out = path.join(root, "out");

// Apache/LiteSpeed rules that replace proxy.ts and the next.config rewrite.
writeFileSync(
  path.join(out, ".htaccess"),
  `Options -MultiViews
DirectoryIndex index.html
ErrorDocument 404 /404.html

RewriteEngine On

# "/" → /en/ when the browser prefers English, otherwise /es/ (was proxy.ts)
RewriteCond %{HTTP:Accept-Language} ^en [NC]
RewriteRule ^$ /en/ [R=302,L]
RewriteRule ^$ /es/ [R=302,L]

# English project URLs are served from the Spanish folder (was the next.config rewrite)
RewriteRule ^en/projects/([^/.]+)$ /en/projects/$1/ [R=301,L]
RewriteRule ^en/projects/(.*)$ /en/proyectos/$1 [L]

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 month"
  ExpiresByType image/jpeg "access plus 1 month"
  ExpiresByType image/png "access plus 1 month"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
`,
);

// Fallback for "/" if the host ignores .htaccess.
writeFileSync(
  path.join(out, "index.html"),
  `<!doctype html><html><head><meta charset="utf-8"><title>Sebastián Gutiérrez Martín</title>
<script>var l=(navigator.languages||[navigator.language||""]).map(function(c){return c.slice(0,2).toLowerCase()}).find(function(c){return c==="es"||c==="en"})||"es";location.replace("/"+l+"/");</script>
<noscript><meta http-equiv="refresh" content="0; url=/es/"></noscript></head><body><a href="/es/">Español</a> · <a href="/en/">English</a></body></html>
`,
);

const deploy = path.join(root, "deploy");
mkdirSync(deploy, { recursive: true });
const zip = path.join(deploy, "sgutierrez-site.zip");
rmSync(zip, { force: true });
// Windows' bsdtar writes zips with forward-slash paths; the files sit at the zip root (no out/ folder).
const tar = process.platform === "win32" ? path.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe") : "zip";
if (process.platform === "win32") execFileSync(tar, ["-a", "-c", "-f", zip, "-C", out, "."], { stdio: "inherit" });
else execFileSync("zip", ["-r", "-q", zip, "."], { cwd: out, stdio: "inherit" });
console.log(`\nZip ready: ${zip}`);
