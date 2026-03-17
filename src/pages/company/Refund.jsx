import { Link } from 'react-router-dom'

const sections = [
  {
    title: '1. Our Commitment',
    icon: '💪',
    content: `At SmartITBox, we are committed to delivering exceptional quality. We stand behind every product and service we offer. If you're not completely satisfied, we want to make it right.`,
  },
  {
    title: '2. 7-Day Money-Back Guarantee',
    icon: '✅',
    content: `We offer a 7-day money-back guarantee on all our subscription products (AutoFlow Pro, WebForge Studio, ConnectHub, DataSync AI, FormBuilder Pro, ReportMaster).

If you are not completely satisfied within the first 7 days of your subscription, contact us at refunds@smartitbox.in and we will issue a full refund — no questions asked.`,
  },
  {
    title: '3. Project-Based Service Refunds',
    icon: '⚙️',
    content: `For custom development and automation projects:

• Before project start: 100% refund if cancelled within 48 hours of contract signing.
• During development: Proportional refund based on work not yet completed. Approved deliverables are non-refundable.
• After final delivery: Refunds are evaluated on a case-by-case basis. If the deliverable does not match the agreed specifications, we will fix it at no charge.`,
  },
  {
    title: '4. How to Request a Refund',
    icon: '📧',
    content: `To request a refund, please:
1. Email us at refunds@smartitbox.in
2. Include your Order ID / Invoice Number
3. Describe the reason for your refund request
4. Attach any relevant screenshots or documentation

We review all refund requests within 2 business days and respond with a decision.`,
  },
  {
    title: '5. Refund Processing Timeline',
    icon: '⏱️',
    content: `Once your refund is approved:
• Credit/Debit Cards: 5–7 business days
• UPI / Net Banking: 3–5 business days
• Razorpay Wallet: 1–2 business days

The exact timing depends on your bank or payment provider.`,
  },
  {
    title: '6. Non-Refundable Items',
    icon: '🚫',
    content: `The following are non-refundable:
• Domain registration fees
• Third-party tool subscription costs (e.g., Zapier, Make.com licenses)
• Setup and onboarding fees once completed
• Customisation work that has been approved and delivered
• Services consumed beyond the 7-day guarantee window`,
  },
  {
    title: '7. Disputes',
    icon: '⚖️',
    content: `If you believe your refund request was incorrectly denied, you may escalate it to our founder directly at arjun@smartitbox.in. We are committed to fair resolution of all disputes.`,
  },
  {
    title: '8. Changes to This Policy',
    icon: '📝',
    content: `We reserve the right to modify this Refund Policy at any time. Changes will be effective immediately upon posting to our website. Your continued use of our services after changes constitutes acceptance of the updated policy.`,
  },
]

const Refund = () => (
  <div className="min-h-screen bg-gray-50 py-16">
    <div className="max-w-3xl mx-auto px-4">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-card p-8 mb-8">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
          💸 Refund Policy
        </div>
        <h1 className="text-3xl md:text-4xl font-black font-poppins text-gray-900 mb-2">
          Refund <span className="gradient-text">Policy</span>
        </h1>
        <p className="text-gray-500 text-sm">Last updated: January 1, 2024</p>

        {/* Highlight guarantee */}
        <div className="mt-5 bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl shrink-0">✅</div>
          <div>
            <p className="font-black text-green-800 text-sm font-poppins">7-Day Money-Back Guarantee</p>
            <p className="text-green-600 text-xs">Not satisfied? Get a full refund within 7 days. No questions asked.</p>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {sections.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{s.icon}</span>
              <h3 className="font-black text-gray-900 font-poppins">{s.title}</h3>
            </div>
            <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{s.content}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-gray-500 text-sm mb-3">Need to request a refund?</p>
        <a href="mailto:refunds@smartitbox.in"
          className="btn-primary inline-block px-7 py-3 text-sm font-bold">
          Email: refunds@smartitbox.in
        </a>
      </div>
    </div>
  </div>
)

export default Refund
