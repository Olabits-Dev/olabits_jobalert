import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Phase 1: use ONE email (the same email you used to create your Resend account)
const TO_EMAILS = ["atilolasamuel15@gmail.com"];

// After domain verification (Phase 2), you can switch to:
// const TO_EMAILS = ["atilolasamuel15@gmail.com", "atilola33@yahoo.com"];

const SOURCES = [
  { name: "Web3 Career — React Remote", url: "https://web3.career/react%2Bremote-jobs" },
  { name: "Web3 Career — Frontend Remote", url: "https://web3.career/front-end%2Bremote-jobs" },
  { name: "CryptoJobsList — Frontend", url: "https://cryptojobslist.com/frontend" },
  { name: "Remote OK — Dev", url: "https://remoteok.com/remote-dev-jobs" },
  { name: "We Work Remotely — Programming", url: "https://weworkremotely.com/categories/remote-programming-jobs" }
];

function buildPitch(roleTitle) {
  return `Hi,

I’m Samuel Atilola — a Frontend & Software Engineer (React, Node.js/Express, PostgreSQL), available immediately for remote contract work.

Highlights:
• SaaS dashboards + responsive UI (React/HTML/CSS/JS)
• API-driven backends (Node/Express) + PostgreSQL
• Automation systems (fintech/crypto-style workflows)

Portfolio: https://olabits-landing-page.onrender.com
GitHub: https://github.com/Olabits-Dev

I’d love to be considered for the ${roleTitle} role.

Best regards,
Samuel Atilola
+234 803 520 8600`;
}

function makeHtml(dateStr) {
  const items = SOURCES.map(s => `
    <li style="margin:8px 0;">
      <b>${s.name}:</b> <a href="${s.url}">${s.url}</a>
    </li>
  `).join("");

  const roleTitle = "Remote Frontend / Software Engineer (React)";
  const pitch = buildPitch(roleTitle).replaceAll("\n", "<br/>");

  return `
  <div style="font-family:Arial,sans-serif;max-width:760px;margin:auto;padding:18px;">
    <h2 style="margin:0 0 10px;">Daily Job Leads — ${dateStr}</h2>
    <p style="color:#555;margin:0 0 14px;">
      Targets: Frontend & Software Engineer (React, Node/Express, PostgreSQL) + Web3/Crypto • Remote
    </p>

    <h3>Where to apply today</h3>
    <ul>${items}</ul>

    <h3 style="margin-top:18px;">Paste-ready application pitch</h3>
    <div style="background:#f7f7ff;border:1px solid #eee;border-radius:12px;padding:12px;">
      <div style="font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;font-size:12px;line-height:1.6;">
        ${pitch}
      </div>
    </div>

    <hr style="border:none;border-top:1px solid #eee;margin:18px 0;" />
    <p style="color:#666;font-size:13px;margin:0;">
      Portfolio: <a href="https://olabits-landing-page.onrender.com">olabits-landing-page.onrender.com</a><br/>
      GitHub: <a href="https://github.com/Olabits-Dev">github.com/Olabits-Dev</a><br/>
      CV: Use your updated PDF when applying.
    </p>
  </div>`;
}

async function main() {
  const dateStr = new Date().toLocaleDateString(undefined, {
    year: "numeric", month: "short", day: "2-digit"
  });

  const html = makeHtml(dateStr);

  // Phase 1 sender (dev/testing):
  // Use this while your domain is not verified yet.
  const from = "Job Alerts <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from,
    to: TO_EMAILS,
    subject: `Daily Job Leads — ${dateStr} (Remote + Web3/Crypto)`,
    html
  });

  if (error) {
    console.error("Resend error:", error);
    process.exit(1);
  }

  console.log("Email sent.");
}

main().catch((e) => {
  console.error("Failed:", e);
  process.exit(1);
});