const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us, such as your name, email address, phone number, and company details when you fill out contact forms, register for an account, or purchase our products and services.

We also collect usage data automatically when you visit our website, including your IP address, browser type, pages visited, time spent on pages, and referring URLs.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to:
• Provide, maintain, and improve our services
• Process transactions and send related information
• Communicate with you about our products, services, and promotions
• Respond to your comments and questions
• Monitor and analyse usage patterns to improve user experience
• Comply with legal obligations`,
  },
  {
    title: '3. Information Sharing',
    content: `We do not sell, trade, rent, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.

We may share information with trusted service providers who assist us in operating our website and conducting our business, provided they agree to keep this information confidential. We may also disclose information when required by law.`,
  },
  {
    title: '4. Data Security',
    content: `We implement appropriate technical and organisational security measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. These include SSL encryption, secure servers, and regular security audits.

However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: '5. Cookies',
    content: `We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier.

You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some portions of our website may not function properly.`,
  },
  {
    title: '6. Data Retention',
    content: `We retain your personal information for as long as your account is active or as needed to provide you services. We will delete or anonymise your information upon request, subject to certain legal obligations that may require us to retain certain data.`,
  },
  {
    title: '7. Your Rights',
    content: `You have the right to:
• Access the personal information we hold about you
• Request correction of inaccurate information
• Request deletion of your personal data
• Object to processing of your information
• Request restriction of processing
• Data portability

To exercise any of these rights, please contact us at privacy@smartitbox.in.`,
  },
  {
    title: '8. Third-Party Links',
    content: `Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies before providing any information.`,
  },
  {
    title: '9. Children\'s Privacy',
    content: `Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately.`,
  },
  {
    title: '10. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "last updated" date below.`,
  },
  {
    title: '11. Contact Us',
    content: `If you have any questions about this Privacy Policy or our data practices, please contact us at:

Email: privacy@smartitbox.in
Phone: +91 98765 43210
Address: India (Remote First Company)`,
  },
]

const Privacy = () => (
  <div className="min-h-screen bg-gray-50 py-16">
    <div className="max-w-3xl mx-auto px-4">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-card p-8 mb-8">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
          🔒 Legal Document
        </div>
        <h1 className="text-3xl md:text-4xl font-black font-poppins text-gray-900 mb-2">
          Privacy <span className="gradient-text">Policy</span>
        </h1>
        <p className="text-gray-500 text-sm">Last updated: January 1, 2024</p>
        <p className="text-gray-600 text-sm mt-3 leading-relaxed">
          At SmartITBox, we take your privacy seriously. This policy explains how we collect, use, and protect your personal information when you use our website and services.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {sections.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
            <h3 className="font-black text-gray-900 mb-3 font-poppins">{s.title}</h3>
            <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{s.content}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-orange-50 border border-orange-200 rounded-2xl p-5 text-center">
        <p className="text-sm text-gray-600">
          Have questions about your privacy?{' '}
          <a href="mailto:privacy@smartitbox.in" className="text-orange-500 font-bold hover:text-orange-600">
            privacy@smartitbox.in
          </a>
        </p>
      </div>
    </div>
  </div>
)

export default Privacy
