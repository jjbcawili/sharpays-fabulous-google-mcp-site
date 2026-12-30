const SITE = {
  appName: "Sharpay’s Fabulous Google MCP",
  domain: "https://google-mcp.jjbcawili.dpdns.org",
  operator: "Jewel Jeremy Bernard G. Cawili",
  supportEmail: "jeweljeremybernardc@gmail.com",
  domainEmail: "jjbcawili@jjbcawili.dpdns.org",
  effectiveDate: "December 30, 2026",
  lastUpdated: "December 30, 2026",
};

const STYLES = `
  :root {
    --bg: #faf9f7;
    --surface: #ffffff;
    --surface-muted: #f3f0ec;
    --text: #1c1917;
    --text-muted: #57534e;
    --accent: #9d174d;
    --accent-soft: #fdf2f8;
    --border: #e7e5e4;
    --radius: 12px;
    --maxw: 880px;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
  }
  a { color: var(--accent); text-decoration: none; }
  a:hover { text-decoration: underline; }
  header {
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 10;
  }
  .nav-inner {
    max-width: var(--maxw);
    margin: 0 auto;
    padding: 0.9rem 1.25rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .brand {
    font-weight: 700;
    font-size: 1rem;
    color: var(--text);
    letter-spacing: -0.01em;
  }
  .brand span { color: var(--accent); }
  nav {
    display: flex;
    gap: 1.1rem;
    font-size: 0.92rem;
    font-weight: 500;
  }
  nav a { color: var(--text-muted); }
  nav a.active, nav a:hover { color: var(--accent); text-decoration: none; }
  main {
    max-width: var(--maxw);
    margin: 0 auto;
    padding: 2.25rem 1.25rem 4rem;
  }
  .hero {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 2rem 1.75rem;
    margin-bottom: 1.75rem;
  }
  .badge {
    display: inline-block;
    background: var(--accent-soft);
    color: var(--accent);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
    margin-bottom: 0.85rem;
  }
  h1 {
    margin: 0 0 0.65rem;
    font-size: clamp(1.65rem, 3.2vw, 2.2rem);
    line-height: 1.2;
    letter-spacing: -0.02em;
  }
  h2 {
    margin: 2rem 0 0.65rem;
    font-size: 1.3rem;
    line-height: 1.3;
    letter-spacing: -0.01em;
    border-bottom: 1px solid var(--border);
    padding-bottom: 0.35rem;
  }
  h3 {
    margin: 1.25rem 0 0.4rem;
    font-size: 1.05rem;
  }
  p { margin: 0 0 0.95rem; color: var(--text); }
  .lead { font-size: 1.05rem; color: var(--text-muted); margin-bottom: 1.2rem; }
  .meta { font-size: 0.88rem; color: var(--text-muted); }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1rem;
    margin: 1.25rem 0;
  }
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1.25rem 1.35rem;
  }
  .card h3 { margin-top: 0; color: var(--text); }
  .card p:last-child, .card ul:last-child { margin-bottom: 0; }
  .callout {
    background: var(--accent-soft);
    border-left: 4px solid var(--accent);
    border-radius: 6px;
    padding: 1rem 1.2rem;
    margin: 1.25rem 0;
  }
  .callout p:last-child { margin-bottom: 0; }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 1.1rem;
  }
  .btn {
    display: inline-block;
    padding: 0.6rem 1.05rem;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.92rem;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
  }
  .btn-primary {
    background: var(--accent);
    color: #ffffff;
    border-color: var(--accent);
  }
  .btn:hover { text-decoration: none; opacity: 0.92; }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 1rem 0 1.4rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    font-size: 0.92rem;
  }
  th, td {
    text-align: left;
    padding: 0.7rem 0.85rem;
    border-bottom: 1px solid var(--border);
    vertical-align: top;
  }
  th {
    background: var(--surface-muted);
    font-weight: 600;
    color: var(--text);
  }
  tr:last-child td { border-bottom: none; }
  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 0.85em;
    background: var(--surface-muted);
    padding: 0.12rem 0.35rem;
    border-radius: 4px;
    word-break: break-word;
  }
  ul { padding-left: 1.25rem; margin: 0.4rem 0 1rem; }
  li { margin-bottom: 0.35rem; }
  footer {
    border-top: 1px solid var(--border);
    background: var(--surface);
    padding: 1.5rem 1.25rem;
    font-size: 0.88rem;
    color: var(--text-muted);
  }
  .footer-inner {
    max-width: var(--maxw);
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .footer-links { display: flex; gap: 1rem; flex-wrap: wrap; }
`;

function renderLayout({ title, description, activePath, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | ${SITE.appName}</title>
  <meta name="description" content="${description}">
  <style>${STYLES}</style>
</head>
<body>
  <header>
    <div class="nav-inner">
      <a class="brand" href="/"><span>Sharpay’s</span> Fabulous Google MCP</a>
      <nav aria-label="Main navigation">
        <a href="/" class="${activePath === "/" ? "active" : ""}">About</a>
        <a href="/privacy" class="${activePath === "/privacy" ? "active" : ""}">Privacy Policy</a>
        <a href="/terms" class="${activePath === "/terms" ? "active" : ""}">Terms</a>
      </nav>
    </div>
  </header>
  <main>
    ${body}
  </main>
  <footer>
    <div class="footer-inner">
      <div>&copy; 2026 ${SITE.operator} &middot; ${SITE.appName}</div>
      <div class="footer-links">
        <a href="/">About</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
        <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

function homePage() {
  return renderLayout({
    title: "About",
    description:
      "Official application homepage for Sharpay’s Fabulous Google MCP, covering the Google Drive MCP and Google Colab MCP OAuth integrations.",
    activePath: "/",
    body: `
      <section class="hero">
        <span class="badge">Google OAuth &amp; Model Context Protocol</span>
        <h1>${SITE.appName}</h1>
        <p class="lead">
          Personal, owner-operated Model Context Protocol (MCP) connectors that bridge AI assistants to
          <strong>Google Drive</strong> and <strong>Google Colab</strong> using standard Google OAuth 2.0 authorization.
        </p>
        <div class="actions">
          <a class="btn btn-primary" href="/privacy">Read Privacy Policy</a>
          <a class="btn" href="/terms">Terms of Service</a>
          <a class="btn" href="mailto:${SITE.supportEmail}">Contact Support</a>
        </div>
      </section>

      <h2>Connected MCP Applications</h2>
      <p>
        This Google Cloud project hosts two separate, isolated OAuth 2.0 Web Application clients under the
        <strong>${SITE.appName}</strong> consent screen. Each client only accesses the Google API required for its specific integration.
      </p>

      <div class="grid">
        <div class="card">
          <h3>Sharpay's Fabulous GDrive MCP</h3>
          <p>
            Connects authorized AI assistant workflows to Google Drive via Google’s Drive MCP endpoint
            (<code>drivemcp.googleapis.com</code>) and a dedicated Cloudflare Worker bridge.
          </p>
          <ul>
            <li>Search, list, read, and inspect files explicitly requested by the user.</li>
            <li>Create or update files in Google Drive only when explicitly instructed by the user.</li>
            <li>Isolated OAuth credentials separate from Colab MCP.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Sharpay's Fabulous Google Colab MCP</h3>
          <p>
            Connects authorized AI assistant workflows to Google Colab via Google’s hosted Colaboratory MCP endpoint
            (<code>colaboratory.googleapis.com</code>) and a dedicated Cloudflare Worker bridge.
          </p>
          <ul>
            <li>List, create, inspect, and manage Colab runtimes and sessions.</li>
            <li>Execute user-directed code snippets inside active Colab sessions.</li>
            <li>Check Colab runtime specifications and subscription status on request.</li>
          </ul>
        </div>
      </div>

      <h2>How It Works &amp; Data Handling</h2>
      <p>
        <strong>${SITE.appName}</strong> is operated by <strong>${SITE.operator}</strong> as a personal productivity tool.
        Requests pass directly over encrypted HTTPS connections from the authorized assistant client through dedicated
        Cloudflare Workers to Google’s official APIs. No third-party advertising networks, analytics trackers, or external
        file-storage databases are used.
      </p>
      <p>
        For complete details on the Google user data accessed, how it is used, stored, protected, and how to revoke access,
        please review our <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>Developer &amp; Support Contact</h2>
      <div class="card">
        <p><strong>Application Name:</strong> ${SITE.appName}</p>
        <p><strong>Operator / Developer:</strong> ${SITE.operator}</p>
        <p><strong>Support Email:</strong> <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></p>
        <p><strong>Domain Contact:</strong> <a href="mailto:${SITE.domainEmail}">${SITE.domainEmail}</a></p>
        <p><strong>Official Domain:</strong> <a href="${SITE.domain}">${SITE.domain}</a></p>
      </div>
    `,
  });
}

function privacyPage() {
  return renderLayout({
    title: "Privacy Policy",
    description:
      "Privacy Policy for Sharpay’s Fabulous Google MCP detailing Google Drive and Google Colab data collection, usage, security, Limited Use compliance, retention, and deletion.",
    activePath: "/privacy",
    body: `
      <section class="hero">
        <span class="badge">Privacy Policy</span>
        <h1>Privacy Policy for ${SITE.appName}</h1>
        <p class="lead">
          This Privacy Policy explains how <strong>${SITE.appName}</strong> (“the Application”), operated by
          <strong>${SITE.operator}</strong>, accesses, uses, stores, protects, and deletes data obtained from Google APIs,
          including Google Drive and Google Colab, through its two OAuth 2.0 Web Application clients:
          <strong>Sharpay's Fabulous GDrive MCP</strong> and <strong>Sharpay's Fabulous Google Colab MCP</strong>.
        </p>
        <p class="meta"><strong>Effective Date:</strong> ${SITE.effectiveDate} &nbsp;&middot;&nbsp; <strong>Last Updated:</strong> ${SITE.lastUpdated}</p>
      </section>

      <h2>1. Information We Collect &amp; Google API Scopes Accessed</h2>
      <p>
        The Application only requests and accesses the minimum Google data required to perform actions explicitly initiated
        by the authenticated user through a connected Model Context Protocol (MCP) assistant client.
      </p>
      <table>
        <thead>
          <tr>
            <th>OAuth Client</th>
            <th>Google Service / Scope</th>
            <th>Data Accessed &amp; Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Sharpay's Fabulous GDrive MCP</strong></td>
            <td>
              Google Drive API &amp; Drive MCP<br>
              <code>https://www.googleapis.com/auth/drive</code><br>
              <code>https://www.googleapis.com/auth/drive.readonly</code>
            </td>
            <td>
              File metadata (names, IDs, MIME types, folders, timestamps) and file contents solely when requested by the user
              to search, read, summarize, create, or organize Google Drive files.
            </td>
          </tr>
          <tr>
            <td><strong>Sharpay's Fabulous Google Colab MCP</strong></td>
            <td>
              Google Colaboratory API &amp; Colab MCP<br>
              (Authorized via Google Cloud OAuth 2.0)
            </td>
            <td>
              Colab runtime listings, runtime specifications, subscription status, active session metadata, code submitted by
              the user for execution, and execution outputs returned by Colab.
            </td>
          </tr>
          <tr>
            <td><strong>OAuth Authentication Credentials</strong></td>
            <td>Google OAuth 2.0 tokens</td>
            <td>
              Temporary access tokens and encrypted refresh tokens required solely to authenticate API requests on the user’s
              behalf to Google’s official endpoints.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        We do <strong>not</strong> collect payment information, advertising identifiers, location history, contacts, Gmail
        messages, browser cookies for tracking, or any unrelated Google account data.
      </p>

      <h2>2. How We Use Your Google User Data</h2>
      <p>Data accessed through the Application is used strictly for the following user-requested purposes:</p>
      <ul>
        <li>Executing Google Drive operations requested directly by the user (listing, searching, reading, creating, or updating files).</li>
        <li>Executing Google Colab operations requested directly by the user (managing runtimes/sessions, checking runtime status, and running user-supplied code).</li>
        <li>Maintaining active, authenticated connections between the user’s chosen AI assistant client and Google’s official APIs.</li>
        <li>Diagnosing technical errors (such as expired tokens or API quota errors) without logging private file contents.</li>
      </ul>

      <h2>3. Data Storage, Processing &amp; Retention</h2>
      <ul>
        <li><strong>Pass-Through Architecture:</strong> Each MCP connector operates as a stateless Cloudflare Worker proxy. Requests and responses are streamed directly between your authorized AI client and Google’s official API endpoints (<code>drivemcp.googleapis.com</code> and <code>colaboratory.googleapis.com</code>).</li>
        <li><strong>No Persistent Content Storage:</strong> The Application does <strong>not</strong> maintain a database of your Google Drive files, file contents, Colab notebooks, source code, or execution outputs. Data is held in memory only for the duration of the active request and discarded immediately after the response is returned.</li>
        <li><strong>Encrypted Credential Storage:</strong> OAuth refresh tokens and client credentials required to keep your connector authenticated are stored exclusively as encrypted environment secrets inside Cloudflare Workers. Credentials are kept separate per OAuth client (Drive credentials are isolated from Colab credentials).</li>
        <li><strong>Operational Logs:</strong> Basic request status metadata (such as HTTP status codes and timestamps) may be retained transiently by Cloudflare according to platform defaults for troubleshooting. We do not log Google Drive file bodies or OAuth tokens.</li>
      </ul>

      <h2>4. Data Sharing &amp; Third-Party Disclosure</h2>
      <p>
        We do <strong>not</strong> sell, rent, trade, or transfer your Google user data to third parties, data brokers, or
        advertising networks. Google user data is only transmitted to:
      </p>
      <ul>
        <li><strong>Google LLC</strong> (the official Google Drive and Google Colaboratory API endpoints) to fulfill your requests.</li>
        <li><strong>Cloudflare, Inc.</strong> solely as the infrastructure provider hosting the encrypted HTTPS proxy Workers.</li>
        <li><strong>Your Authorized AI Assistant Client</strong> (such as Gemini or ChatGPT) that you explicitly connected to receive the tool response.</li>
      </ul>
      <p>
        We do <strong>not</strong> use Google user data to train, fine-tune, or improve generalized machine learning or AI models,
        and we do <strong>not</strong> allow humans to read your Google user data unless you explicitly request support or it is
        required by law.
      </p>

      <h2>5. Google API Services User Data Policy (Limited Use Disclosure)</h2>
      <div class="callout">
        <p>
          <strong>${SITE.appName}</strong>’s use and transfer to any other app of information received from Google APIs will adhere
          to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>,
          including the <strong>Limited Use</strong> requirements.
        </p>
      </div>
      <p>Specifically, data obtained from Google Drive and Google Colab APIs is never used for serving advertisements, creating user profiles, selling to third parties, or transferring to unrelated services.</p>

      <h2>6. Data Security</h2>
      <p>We take reasonable technical and organizational measures to protect your information:</p>
      <ul>
        <li>All communications between your assistant client, Cloudflare Workers, and Google APIs are encrypted in transit using HTTPS/TLS.</li>
        <li>OAuth client IDs, client secrets, and refresh tokens are stored as encrypted platform secrets and never committed to source control or exposed in public webpages.</li>
        <li>Google Drive and Google Colab use separate, isolated OAuth 2.0 Web Application clients and separate Cloudflare Workers so permissions are strictly compartmentalized.</li>
      </ul>

      <h2>7. Revoking Access &amp; Deleting Your Data</h2>
      <p>You retain full control over your Google account connection and can revoke access at any time:</p>
      <ol>
        <li>Visit your <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Google Account Permissions</a> page.</li>
        <li>Locate <strong>${SITE.appName}</strong> (or the associated Drive/Colab MCP app) and select <strong>Remove Access</strong>.</li>
        <li>To request immediate deletion of any stored OAuth refresh token secrets from the Cloudflare Worker environment, email <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a>. Because no Google Drive files or Colab notebooks are stored in any Application database, revoking access and removing tokens completes deletion.</li>
      </ol>

      <h2>8. Children’s Privacy</h2>
      <p>
        This Application is not directed to individuals under the age of 13 and does not knowingly collect personal
        information from children.
      </p>

      <h2>9. Changes to This Privacy Policy</h2>
      <p>
        We may update this Privacy Policy if the Application’s functionality, scopes, or legal requirements change. Any updates
        will be posted on this page with an updated “Last Updated” date.
      </p>

      <h2>10. Contact Us</h2>
      <p>If you have questions, concerns, or data deletion requests regarding this Privacy Policy, please contact:</p>
      <div class="card">
        <p><strong>Operator:</strong> ${SITE.operator}</p>
        <p><strong>Email:</strong> <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></p>
        <p><strong>Alternate Contact:</strong> <a href="mailto:${SITE.domainEmail}">${SITE.domainEmail}</a></p>
        <p><strong>Privacy Policy URL:</strong> <a href="${SITE.domain}/privacy">${SITE.domain}/privacy</a></p>
      </div>
    `,
  });
}

function termsPage() {
  return renderLayout({
    title: "Terms of Service",
    description: "Terms of Service for Sharpay’s Fabulous Google MCP.",
    activePath: "/terms",
    body: `
      <section class="hero">
        <span class="badge">Terms of Service</span>
        <h1>Terms of Service</h1>
        <p class="lead">
          These terms govern access to and use of <strong>${SITE.appName}</strong>, operated by <strong>${SITE.operator}</strong>.
        </p>
        <p class="meta"><strong>Effective Date:</strong> ${SITE.effectiveDate}</p>
      </section>

      <h2>1. Scope of Service</h2>
      <p>
        ${SITE.appName} provides personal Model Context Protocol (MCP) connectors that allow an authorized user to interact
        with their own Google Drive files and Google Colab runtimes through supported AI assistant clients.
      </p>

      <h2>2. Authorized Use</h2>
      <p>
        Use of the Application requires valid Google OAuth 2.0 authorization. You may only connect accounts you own or are
        explicitly authorized to access, and you agree to comply with Google’s Terms of Service and Acceptable Use Policies
        for Google Drive and Google Colab.
      </p>

      <h2>3. Availability &amp; Disclaimers</h2>
      <p>
        The Application is provided “as is” without warranties of uninterrupted availability. Availability depends on upstream
        Google APIs and Cloudflare Workers infrastructure. You may revoke access at any time through your Google Account settings.
      </p>

      <h2>4. Contact</h2>
      <p>
        Questions regarding these terms may be sent to <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> or
        <a href="mailto:${SITE.domainEmail}">${SITE.domainEmail}</a>.
      </p>
    `,
  });
}

function htmlResponse(html, status = 200) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    switch (path) {
      case "/":
      case "/index.html":
      case "/about":
        return htmlResponse(homePage());
      case "/privacy":
      case "/privacy-policy":
        return htmlResponse(privacyPage());
      case "/terms":
      case "/terms-of-service":
        return htmlResponse(termsPage());
      case "/robots.txt":
        return new Response("User-agent: *\nAllow: /\n", {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      case "/health":
        return new Response(
          JSON.stringify({ ok: true, service: "sharpays-fabulous-google-mcp-site" }),
          { headers: { "Content-Type": "application/json; charset=utf-8" } }
        );
      default:
        return htmlResponse(
          renderLayout({
            title: "Page Not Found",
            description: "The requested page could not be found.",
            activePath: "",
            body: `
              <section class="hero">
                <h1>404 — Page Not Found</h1>
                <p class="lead">The page <code>${path}</code> does not exist on this site.</p>
                <div class="actions">
                  <a class="btn btn-primary" href="/">Go to Homepage</a>
                  <a class="btn" href="/privacy">Privacy Policy</a>
                  <a class="btn" href="/terms">Terms of Service</a>
                </div>
              </section>
            `,
          }),
          404
        );
    }
  },
};
