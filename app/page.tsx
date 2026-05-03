export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Catches Prod API Keys<br />
          <span className="text-[#58a6ff]">Used in Dev Environments</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Monitor API key usage patterns and get instant alerts when production keys leak into development or staging. Built for DevOps teams and security engineers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $39/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center">
          <div>
            <div className="text-2xl font-bold text-white">JS SDK</div>
            <div className="text-xs text-[#8b949e] mt-1">Drop-in snippet</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">Webhooks</div>
            <div className="text-xs text-[#8b949e] mt-1">Real-time alerts</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">&lt;1min</div>
            <div className="text-xs text-[#8b949e] mt-1">Setup time</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center shadow-xl">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$39</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'JavaScript SDK for any framework',
              'Webhook alerts to Slack, PagerDuty',
              'Pattern-based environment detection',
              'Unlimited API key monitoring',
              'Dashboard & audit logs',
              'Email support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does environment detection work?</h3>
            <p className="text-[#8b949e] text-sm">The SDK inspects request headers, hostnames, and environment variables to classify each call as production, staging, or development. It then cross-references the API key prefix patterns you register to flag mismatches instantly.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which frameworks are supported?</h3>
            <p className="text-[#8b949e] text-sm">The JavaScript SDK works with Node.js, Next.js, Express, Fastify, and any browser-based app. A single <code className="bg-[#0d1117] px-1 rounded text-[#58a6ff]">npm install</code> and a few lines of config is all you need.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What happens when a mismatch is detected?</h3>
            <p className="text-[#8b949e] text-sm">You receive an immediate webhook notification to any endpoint you configure — Slack, PagerDuty, email, or your own system. The dashboard logs every incident with full context for auditing.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} API Key Environment Mismatch Detector. All rights reserved.
      </footer>
    </main>
  )
}
