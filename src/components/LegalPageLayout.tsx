/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, Receipt, Truck, CornerUpLeft } from 'lucide-react';

interface LegalPageLayoutProps {
  policyType: 'privacy' | 'terms' | 'shipping' | 'refund';
}

export const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({ policyType }) => {
  const storeUrl = 'https://techgalaxyme.myshopify.com';
  const email = 'thegondaminivlog1@gmail.com';
  const phone = '+91 9415022707';
  const location = 'Gonda, Uttar Pradesh, India - 271001';
  const owner = 'Harshvardhan Tiwari';

  if (policyType === 'privacy') {
    return (
      <div className="bg-white p-6 sm:p-10 rounded-2xl border border-zinc-150 animate-fade-in font-sans text-zinc-700 leading-relaxed max-w-4xl mx-auto">
        <div className="flex items-center gap-3 border-b border-zinc-150 pb-5 mb-6">
          <div className="p-3 bg-zinc-100 rounded-full text-zinc-900">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-heading font-black text-2xl text-zinc-950">Privacy Policy</h1>
            <p className="text-xs text-zinc-400">Last updated: June 14, 2026</p>
          </div>
        </div>

        <div className="space-y-6 text-sm">
          <p>
            At <strong>Tech Galaxy Me</strong> (accessible from <a href={storeUrl} className="text-zinc-900 hover:underline">{storeUrl}</a>), the privacy of our visitors and customers is of supreme importance. This Privacy Policy document outlines the types of personal data we collect, record, and how we use it to fulfill our dropshipping operations safely.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">1. Information We Collect</h2>
          <p>
            When you purchase products or complete checkout templates on our store, we collect personal information you explicitly provide to us, including:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Identity Details:</strong> Full Name, title.</li>
            <li><strong>Contact Details:</strong> Email address, mobile telephone number (used for delivery coordination and WhatsApp alerts).</li>
            <li><strong>Shipping Data:</strong> Complete home address, City, State, and PIN code.</li>
            <li><strong>Financial Data:</strong> Selected payment choices (UPI ID handles, transaction states). We do not record complete credit card information on our servers; they are processed by safe 256-bit SSL certified Shopify-style payment nodes.</li>
          </ul>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">2. How We Use Your Information</h2>
          <p>We process your data to fulfill dropship contracts and offer seamless communication. Specific fields of utility include:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Processing, packing, and dispatching your e-commerce orders via active Indian courier services.</li>
            <li>Coordinating delivery updates to Gonda, Uttar Pradesh, and across other PAN-India regions.</li>
            <li>Dispensation of automated shipping lists, receipt notifications, and support tickets via WhatsApp.</li>
            <li>Guarding our application against malicious code, transactions, or fake account creations.</li>
          </ul>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">3. Third-party Sharing (Dropship Partners)</h2>
          <p>
            As a <strong>dropshipping</strong> model store powered by <strong>{owner}</strong>, we share delivery addresses and contact information with verified global supply depots and courier transport groups to ensure products travel safely from hubs directly to your doorstep. We never sell your personal information to third-party marketing entities.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">4. Cookies and Logs</h2>
          <p>
            Our host logs basic technical specifications like IP addresses, browser agents, cookies, and referral streams to analyze page loading benchmarks and visual layout responsive conversions.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">5. Contact and Queries</h2>
          <p>
            For privacy inquiries or request to expunge your customer metrics, contact our administrator:
          </p>
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 mt-2">
            <p><strong>Brand Owner:</strong> {owner}</p>
            <p><strong>HQ Node:</strong> {location}</p>
            <p><strong>Email support:</strong> <a href={`mailto:${email}`} className="text-zinc-900 underline">{email}</a></p>
            <p><strong>WhatsApp Support line:</strong> {phone}</p>
          </div>
        </div>
      </div>
    );
  }

  if (policyType === 'terms') {
    return (
      <div className="bg-white p-6 sm:p-10 rounded-2xl border border-zinc-150 animate-fade-in font-sans text-zinc-700 leading-relaxed max-w-4xl mx-auto">
        <div className="flex items-center gap-3 border-b border-zinc-150 pb-5 mb-6">
          <div className="p-3 bg-zinc-100 rounded-full text-zinc-900">
            <Receipt className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-heading font-black text-2xl text-zinc-950">Terms & Conditions</h1>
            <p className="text-xs text-zinc-400">Last updated: June 14, 2026</p>
          </div>
        </div>

        <div className="space-y-6 text-sm">
          <p>
            Welcome to <strong>Tech Galaxy Me</strong>. These Terms and Conditions outline the legal parameters, agreements, and ground rules for utilizing our Shopify e-commerce platform hosted at <a href={storeUrl} className="text-zinc-900 hover:underline">{storeUrl}</a>.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">1. Consent and Eligibility</h2>
          <p>
            By accessing Tech Galaxy Me, completing purchase routes, or executing customer forms, you represent that you are at least 18 years of age or accessing under parental guidance.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">2. Commercial & Dropship Nature</h2>
          <p>
            You acknowledge that Tech Galaxy Me operates on an authorized <strong>Dropshipping Business Model</strong> orchestrated by founder <strong>{owner}</strong> from Gonda, Uttar Pradesh. Consequently, actual product warehousing, global freight, and delivery routing are dispatched transit-style directly from our authorized technological hubs and production agents.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">3. Accuracy of Pricing & Descriptions</h2>
          <p>
            We strive to display prices (in Indian Rupees - INR), discounts, and specifications of items with meticulous precision. However, visual distortions, screen settings, or suppliers modifications may cause minor discrepancies in colors or descriptions. We reserve the correct mandate to reject or cancel any order placed at an erroneous price tag before package dispatch.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">4. Intellectual Propriety</h2>
          <p>
            All media elements, custom layout blueprints, logos, brand titles (Tech Galaxy Me), styling cards, and descriptive copy of goods are copy-write properties of Tech Galaxy Me unless otherwise stated. Unlawful distribution of media is strictly forbidden.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">5. Customer Limitations on Safety</h2>
          <p>
            You are strictly prohibited from utilizing malicious scripts, SQL injections, or fake order creations to damage or hijack our application infrastructure. Failure to conform to these safety parameters will result in immediate termination of store access and reportage to lawful authorities.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">6. Local Jurisdictional Rules</h2>
          <p>
            These conditions, contracts, and dispute resolutions are governed strictly by the laws and legal structures of the Gonda District, State of Uttar Pradesh, India.
          </p>
        </div>
      </div>
    );
  }

  if (policyType === 'shipping') {
    return (
      <div className="bg-white p-6 sm:p-10 rounded-2xl border border-zinc-150 animate-fade-in font-sans text-zinc-700 leading-relaxed max-w-4xl mx-auto">
        <div className="flex items-center gap-3 border-b border-zinc-150 pb-5 mb-6">
          <div className="p-3 bg-zinc-100 rounded-full text-zinc-900">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-heading font-black text-2xl text-zinc-950">Shipping Policy</h1>
            <p className="text-xs text-zinc-400">Last updated: June 14, 2026</p>
          </div>
        </div>

        <div className="space-y-6 text-sm">
          <p>
            Thank you for shopping at <strong>Tech Galaxy Me</strong>! We aim to deliver premium products securely and quickly, regardless of where you live in India.
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">1. Warehousing and Dropship Logistics</h2>
          <p>
            As a premium dropshipping establishment, our order lines are transmitted instantly to our closest tech-fulfillment depots located internationally and across major Indian metropolitan centers. This allows us to cut storage costs and pass massive product discounts directly to our consumers!
          </p>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">2. Delivery Timeframes & Shipping Costs</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>FREE PAN/All-India Shipping:</strong> We provide 100% free delivery across all major states of India for any cart total matching or exceeding ₹1,500. For lower values, a flat standard shipping premium of ₹99 is applicable.</li>
            <li><strong>Processing Timeline:</strong> Orders are validated, packaged, and handed over to courier networks within 1 - 2 business days.</li>
            <li><strong>Transit Duration:</strong> Standard deliveries arrive at your doorstep in Gonda, Delhi, Mumbai, Bihar or anywhere else in India within <strong>3 to 5 business days</strong> from dispatch. Special remote pin-codes might experience rare delays of 1-2 days.</li>
          </ul>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">3. Tracking and Courier Partners</h2>
          <p>
            Once your consignment is rolled out, tracking numbers are automatically shared with you via email and WhatsApp. We coordinate exclusively with reputed national express logistics agencies including:
          </p>
          <div className="flex flex-wrap gap-3 py-2">
            <span className="bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-700">Blue Dart</span>
            <span className="bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-700">Delhivery</span>
            <span className="bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-700">XpressBees</span>
            <span className="bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-700">Express Post</span>
          </div>

          <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">4. Shipment Absences & Address Issues</h2>
          <p>
            Customers are requested to ensure phone numbers (+91-XXXXXXXXXX) are reachable and street coordinates are precise. Our courier associates will make at most three attempts to deliver the parcel before returning it to our dispatch nodes.
          </p>
        </div>
      </div>
    );
  }

  // REFUND POLICY
  return (
    <div className="bg-white p-6 sm:p-10 rounded-2xl border border-zinc-150 animate-fade-in font-sans text-zinc-700 leading-relaxed max-w-4xl mx-auto">
      <div className="flex items-center gap-3 border-b border-zinc-150 pb-5 mb-6">
        <div className="p-3 bg-zinc-100 rounded-full text-zinc-900">
          <CornerUpLeft className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-heading font-black text-2xl text-zinc-950">Refund & Cancellation Policy</h1>
          <p className="text-xs text-zinc-400">Last updated: June 14, 2026</p>
        </div>
      </div>

      <div className="space-y-6 text-sm">
        <p>
          At <strong>Tech Galaxy Me</strong>, we guarantee 100% buyer satisfaction. If you are not happy with your product purchase, we are here to support you with our flexible returns system.
        </p>

        <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">1. 7-Day Hassle-Free Returns</h2>
        <p>
          We offer an easy <strong>7-Day Returns Window</strong> starting from the actual calendar date your package was physically delivered. If 7 days have passed since your delivery, we unfortunately cannot offer a reimbursement or exchange.
        </p>

        <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">2. Eligibility for Returns & Exchanges</h2>
        <p>To request a successful refund, the item must comply with the following state parameters:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>The gadget/accessory must be pristine, unused, clean, and in the exact condition you received it.</li>
          <li>The device must be packed inside its original outer manufacturer box, featuring all labels, stickers, user guides, or peripheral accessories.</li>
          <li>For electronics, the seal must not be forcefully breached unless the item received was physically dead on arrival (DOA).</li>
        </ul>

        <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">3. Refund Processing and Cash On Delivery (COD) Returns</h2>
        <p>
          Once your returned package reaches our Gonda or metropolitan depot and is audited for safety, your refund is processed. For online payments, funds are restored back to your respective Debit Card/UPI ID within <strong>5-7 business days</strong>.
        </p>
        <p>
          <strong>For Cash On Delivery (COD) orders:</strong> You are requested to supply a bank account IBAN/UPI string to our WhatsApp customer team. The refund will be credited directly inside your respective bank account within 5 days!
        </p>

        <h2 className="font-heading font-bold text-lg text-zinc-900 mt-6">4. Damaged or Defective Items (Dead on Arrival)</h2>
        <p>
          In rare dropship instances where items undergo structural stress during courier travel, we provide <strong>100% Free Replacement</strong>. Contact our support team immediately (within 48 hours of unpacking) at <a href={`mailto:${email}`} className="text-zinc-900 underline">{email}</a> or WhatsApp at <strong>{phone}</strong>, ideally attaching an unboxing video or photographs.
        </p>
      </div>
    </div>
  );
};
