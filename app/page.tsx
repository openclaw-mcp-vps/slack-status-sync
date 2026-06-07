export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For freelancers &amp; consultants
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Sync your Slack status<br />
          <span className="text-[#58a6ff]">across every workspace</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Update your status once and SlackSync instantly propagates it to all your connected Slack workspaces — with custom rules per workspace.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $9/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">Cancel anytime. No lock-in.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "⚡", title: "Real-time sync", desc: "Webhooks propagate changes in seconds" },
          { icon: "🔧", title: "Custom rules", desc: "Override status per workspace as needed" },
          { icon: "🔒", title: "Secure OAuth", desc: "Official Slack OAuth — no passwords stored" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-sm text-[#8b949e]">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-4xl font-bold text-white mb-1">$9<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] mb-6">Everything included</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited Slack workspaces",
              "Real-time status sync via webhooks",
              "Custom per-workspace rules",
              "Presence sync (active / away)",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start syncing now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does SlackSync connect to my workspaces?",
              a: "We use Slack's official OAuth flow. You authorize each workspace individually and we only request the minimum scopes needed to read and update your status."
            },
            {
              q: "Can I set different statuses per workspace?",
              a: "Yes. Custom rules let you map a source status to a different message or emoji for specific workspaces, so you stay professional in every context."
            },
            {
              q: "What happens if I cancel my subscription?",
              a: "Your connected workspaces are immediately disconnected and all tokens are deleted. You can cancel anytime from your billing portal with one click."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-sm text-[#8b949e]">
        &copy; {new Date().getFullYear()} SlackSync. Not affiliated with Slack Technologies.
      </footer>
    </main>
  );
}
