import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-primary font-semibold mb-10 hover:text-primary-dark transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
        <h1 className="font-display text-4xl font-bold text-ink mb-6">Privacy Policy</h1>
        <p className="text-muted mb-4">Last updated: June 2025</p>
        <div className="prose max-w-none text-ink/80 leading-relaxed space-y-4">
          <p>Ace Tarmac &amp; Landscapes ("we", "us", "our") is committed to protecting your personal information. This policy explains how we collect, use, and protect data submitted through this website.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-6">Information we collect</h2>
          <p>We collect information you submit via our contact form including your name, email address, phone number, postcode, and any message or files you attach. This information is used solely to respond to your enquiry.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-6">How we use your data</h2>
          <p>Your data is used to contact you about your enquiry, provide quotes, and arrange services. We do not sell or share your data with third parties for marketing purposes.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-6">Contact</h2>
          <p>For any data-related queries, call us on 07592 510926 or write to: 6 Millbrook Way, Brierlyhill, DY5 3YY.</p>
        </div>
      </div>
    </div>
  )
}
