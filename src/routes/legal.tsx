import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Terms & Privacy | Tri-Boro Auto Body" },
      { name: "description", content: "Terms of Use and Privacy Policy for Len Tan Corp d/b/a Tri-Boro Auto Body, including repair guarantees, website analytics, and contact information." },
      { property: "og:title", content: "Terms & Privacy | Tri-Boro Auto Body" },
      { property: "og:description", content: "Our website terms, privacy practices, and repair guarantee lookup information." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://triboroautobody.com/legal" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://triboroautobody.com/legal" }],
  }),
  component: Legal,
});

const sections = [
  ["terms", "Terms of Use"],
  ["website-info", "Website information"],
  ["warranty-terms", "Warranty certificate lookup"],
  ["privacy", "Privacy Policy"],
  ["information", "Information we may collect"],
  ["site-analytics", "Analytics & hosting"],
  ["warranty-privacy", "Warranty lookup information"],
  ["google-messaging", "Google messaging"],
  ["google-services", "Google Maps & fonts"],
  ["contact", "Contact"],
] as const;

function Legal() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="container-x py-20 md:py-24">
          <span className="eyebrow text-ice/80">Len Tan Corp d/b/a Tri-Boro Auto Body</span>
          <h1 className="mt-4 text-4xl md:text-6xl text-primary-foreground">Terms &amp; Privacy</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/75">These policies explain the terms for using our website and how information may be handled when you contact us or use our online services.</p>
          <p className="mt-6 text-sm text-primary-foreground/60">Effective date: December 18, 2026</p>
        </div>
      </section>
      <div className="container-x mt-10 grid items-start gap-8 lg:mt-14 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24" aria-label="On this page">
          <h2 className="text-lg">On this page</h2>
          <nav aria-label="Legal sections" className="mt-4 flex flex-col">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="border-b border-border py-3 text-sm text-muted-foreground transition-colors last:border-0 hover:text-accent focus-visible:outline-2 focus-visible:outline-ring">{label}</a>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 space-y-6">
<article className="legal-policy-card rounded-2xl border border-border bg-card p-6 sm:p-10 lg:p-12" id="terms">
        <h2>Terms of Use</h2>
        <p className="text-sm text-muted-foreground">Effective date: December 18, 2026</p>
        <p>These Terms of Use apply to your use of <strong>triboroautobody.com</strong> and its related online services (collectively, the “Website”), operated by <strong>Len Tan Corp d/b/a Tri-Boro Auto Body</strong> (“Tri-Boro,” “we,” “us,” or “our”). By using the Website, you agree to these Terms. If you do not agree, please do not use the Website.</p>

        <h3 id="website-info">Website information</h3>
        <p>The Website provides general information about Tri-Boro Auto Body, its services, hours, and ways to contact the shop. We try to keep the information accurate and current, but it may contain errors or become outdated. Contact us directly to confirm details.</p>
        <p>Descriptions of services, pricing, repair timelines, insurance coordination, and estimates are general information. A Website inquiry or estimate request does not create a repair agreement, guarantee a price or completion date, or obligate Tri-Boro to perform work. Repair work is subject to a separate written estimate, authorization, repair order, or other agreement.</p>

        <h3>Repairs and warranties</h3>
        <p>The terms governing a repair, payment, parts, insurance, and any warranty are those in the applicable written estimate, repair order, warranty certificate, or other agreement. If Website content differs from a signed repair document, the signed document controls.</p>

        <h3 id="warranty-terms">Warranty certificate lookup</h3>
        <p>The Website may link to our online warranty certificate lookup at <a href="https://tbwarranty.lovable.app/" target="_blank" rel="noopener noreferrer">tbwarranty.lovable.app</a>. The lookup may ask you to enter your vehicle’s license plate number to retrieve a certificate. It is provided to help customers access warranty information. Do not use it to search for information about vehicles or people without authorization.</p>
        <p>The lookup is hosted by Lovable and may be subject to Lovable’s terms and policies. We do not control third-party services and are not responsible for their availability or operation.</p>

        <h3>Google messaging</h3>
        <p>You may be able to message us through Google Search, Maps, or our Google Business Profile. If Google AI-enabled messaging is active, Google’s AI agent may respond to common questions using information from our Business Profile and verified online sources. AI responses may be incomplete or inaccurate and are not a repair estimate, authorization, or guarantee. Contact us directly to confirm important details or speak with a representative.</p>

        <h3>Third-party services and links</h3>
        <p>The Website may contain links to services operated by third parties, including Google and Lovable. Those services have their own terms and privacy policies. Len Tan Corp d/b/a Tri-Boro Auto Body is not responsible for their content, availability, or practices. Your use of those services is subject to their applicable terms.</p>

        <h3>Acceptable use</h3>
        <p>You may use the Website for lawful purposes. You may not:</p>
        <ul>
          <li>Attempt to gain unauthorized access to the Website or its systems.</li>
          <li>Interfere with the Website’s operation or security.</li>
          <li>Introduce malicious code or use the Website to distribute spam.</li>
          <li>Submit false, unlawful, or harmful material.</li>
          <li>Use the warranty lookup to access information without authorization.</li>
        </ul>

        <h3>Website content</h3>
        <p>The Website’s text, branding, design, and images are owned by Tri-Boro or used with permission. You may not copy, modify, distribute, or reuse Website content without permission, except as allowed by law.</p>

        <h3>Disclaimer</h3>
        <p>The Website and its content are provided “as is” and “as available.” To the extent permitted by law, Tri-Boro makes no warranties about the Website’s availability, accuracy, or suitability for a particular purpose. Website information does not replace a written repair estimate, repair authorization, warranty certificate, or other agreement. Nothing in these Terms limits rights or remedies that cannot legally be limited.</p>

        <h3>Limitation of liability</h3>
        <p>To the extent permitted by law, Len Tan Corp d/b/a Tri-Boro Auto Body is not liable for indirect, incidental, special, or consequential damages arising from your use of, or inability to use, the Website or a third-party service linked from it. Nothing in these Terms excludes liability that cannot legally be excluded.</p>

        <h3>Changes to these Terms</h3>
        <p>We may update these Terms by posting a revised version on the Website. The revised Terms take effect when posted. Your continued use of the Website after a change means you accept the updated Terms.</p>

        <h3>Governing law</h3>
        <p>New Jersey law governs these Terms, without regard to its conflict-of-law rules. Any dispute will be handled in a court with proper jurisdiction in New Jersey, unless applicable law requires otherwise.</p>

        <h3 id="contact">Contact</h3>
        <div className="rounded-xl border-l-4 border-accent bg-secondary/60 p-5"><strong>Len Tan Corp d/b/a Tri-Boro Auto Body</strong><br />5-35 Saddle River Road<br />Fair Lawn, NJ 07410<br />Phone: <a href="tel:+12017914118">(201) 791-4118</a><br />Email: <a href="mailto:office@triboroautobody.com">office@triboroautobody.com</a></div>
      </article>

<article className="legal-policy-card rounded-2xl border border-border bg-card p-6 sm:p-10 lg:p-12" id="privacy">
        <h2>Privacy Policy</h2>
        <p className="text-sm text-muted-foreground">Effective date: December 18, 2026</p>
        <p>Len Tan Corp d/b/a Tri-Boro Auto Body (“Tri-Boro,” “we,” “us,” or “our”) respects your privacy. This Privacy Policy explains what information we may collect when you visit <strong>triboroautobody.com</strong> (the “Website”), use our online warranty certificate lookup, contact us, or message us through Google Business Profile.</p>

        <h3 id="information">Information we may collect</h3>
        <p>You can browse the Website without submitting personal information. If you contact us or use a form on the Website, we may collect information you choose to provide, such as your name, email address, phone number, vehicle information, and the details of your question or repair request.</p>
        <p>Our online warranty certificate lookup may ask you to enter your vehicle’s license plate number to retrieve a warranty certificate. Please avoid sending sensitive information—such as payment card numbers, government ID numbers, or insurance documents—through a general website form or messaging service.</p>
        <h3 id="site-analytics">Website analytics and hosting</h3>
        <p>We use Lovable’s visitor analytics to understand how people use this Website. This analytics service uses no cookies, stores nothing on your device, does not keep IP addresses, and does not identify visitors. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable’s privacy policy</a> explains how it handles it.</p>
        <p>It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year.</p>
        <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.</p>
        <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn’t identify you.</p>
        <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>

        <h3 id="warranty-privacy">Warranty certificate lookup</h3>
        <p>Our online warranty certificate lookup is available at <a href="https://tbwarranty.lovable.app/" target="_blank" rel="noopener noreferrer">tbwarranty.lovable.app</a>. It is hosted by Lovable. Information entered into the lookup, including a license plate number, may be processed or stored by Lovable and its infrastructure providers so the lookup can operate and retrieve the requested certificate.</p>
        <p>For information about Lovable’s data practices, see <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable’s Privacy Policy</a>.</p>

        <h3 id="google-messaging">Google messaging</h3>
        <p>If you message us through Google Search, Maps, or another Google Business Profile feature, Google processes the conversation through its services. If AI-enabled messaging is turned on, Google’s AI agent may use information from our Business Profile and verified online sources, including our Website, to answer common questions. We may review messages and respond ourselves. Messages and related data may be available to us and Google under their respective policies and settings. Please don’t send sensitive personal or financial information through messaging.</p>
        <p>For more information, see <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s Privacy Policy</a>.</p>

        <h3 id="google-services">Google Maps and fonts</h3>
        <p>Our contact page embeds Google Maps. When the map loads or you interact with it, your browser connects to Google, which may collect technical information, including your IP address, browser and device information, and interactions with its services. Google may use cookies or similar technologies and retain information under its own policies and settings. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s Privacy Policy</a>.</p>
        <p>We use Google Fonts to display our website’s typefaces. Your browser requests font files from Google and sends your IP address, the requested URL, and request headers including browser and operating system information and the referring page. The Google Fonts API does not set or log cookies, and Google says it does not use this information to create user profiles or for targeted advertising. See <a href="https://developers.google.com/fonts/faq/privacy" target="_blank" rel="noopener noreferrer">Google Fonts privacy information</a>.</p>

        <h3>How we use information</h3>
        <p>We may use information you provide to:</p>
        <ul>
          <li>Respond to questions and estimate or service requests.</li>
          <li>Retrieve or provide access to warranty information.</li>
          <li>Coordinate vehicle repairs and communicate about your vehicle.</li>
          <li>Operate, maintain, and protect the Website and our business.</li>
          <li>Meet legal, regulatory, insurance, or recordkeeping obligations.</li>
        </ul>
        <p>We do not sell personal information. We may share information with service providers who help operate the Website, warranty lookup, or customer communications. We may also share information when reasonably necessary to provide a requested service, comply with the law, protect rights and safety, or handle a business transfer.</p>

        <h3>How long we keep information</h3>
        <p>We keep information for as long as reasonably needed for the purposes described in this policy, including customer service, business records, and legal obligations. Retention periods may vary depending on the type of information and why it was collected. Third-party providers may retain information under their own policies and settings.</p>

        <h3>Your choices and privacy questions</h3>
        <p>You can choose not to submit information through the Website or use the online lookup. You may contact us to ask about information you have provided or request its correction or deletion, subject to applicable legal and business recordkeeping requirements.</p>
        <div className="rounded-xl border-l-4 border-accent bg-secondary/60 p-5"><strong>Len Tan Corp d/b/a Tri-Boro Auto Body</strong><br />5-35 Saddle River Road<br />Fair Lawn, NJ 07410<br />Phone: <a href="tel:+12017914118">(201) 791-4118</a><br />Email: <a href="mailto:office@triboroautobody.com">office@triboroautobody.com</a></div>

        <h3>Children’s privacy</h3>
        <p>The Website is intended for a general audience and is not directed to children under 13. We do not knowingly collect personal information from children under 13 through the Website.</p>

        <h3>Changes to this policy</h3>
        <p>We may update this Privacy Policy as our Website or practices change. The updated version will be posted here with a revised effective date.</p>
      </article>
        </div>
      </div>
    </>
  );
}
