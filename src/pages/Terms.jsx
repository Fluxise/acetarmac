import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-primary font-semibold mb-10 hover:text-primary-dark transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
        <h1 className="font-display text-4xl font-bold text-ink mb-6">Terms &amp; Conditions</h1>
        <p className="text-muted mb-4">Last updated: June 2025</p>
        <div className="prose max-w-none text-ink/80 leading-relaxed space-y-4">
          <p>By using this website you agree to the following terms. Ace Tarmac &amp; Landscapes reserves the right to update these terms at any time.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-6">Services</h2>
          <p>All quotes provided via this website are estimates only. Final pricing is confirmed after an on-site survey. We reserve the right to decline any job at our discretion.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-6">Liability</h2>
          <p>Ace Tarmac &amp; Landscapes will not be held liable for any indirect or consequential loss arising from our services beyond the value of the contract agreed.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-6">Contact</h2>
          <p>Questions about these terms? Call 07592 510926 or visit us at 6 Millbrook Way, Brierlyhill, DY5 3YY.</p>
        </div>
      </div>
    </div>
  )
}
