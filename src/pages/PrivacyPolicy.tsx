import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import Layout from '../components/Layout';

const PrivacyPolicy = () => {
  return (
    <Layout>
      <div className="bg-navy pt-32 pb-20 min-h-screen">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-white/40 hover:text-gold transition-colors font-mono text-xs tracking-widest uppercase border border-white/10 px-4 py-2 rounded-full bg-white/5"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 mb-12">
              <div className="text-center mb-12">
                <h1 className="font-serif text-4xl md:text-5xl text-white font-bold mb-4">PRIVACY POLICY</h1>
                <p className="text-gold font-mono text-sm tracking-widest uppercase">Karwai Risk Consultancy PLT</p>
                <p className="text-white/40 mt-4 italic">In accordance with the Personal Data Protection Act 2010 (Malaysia)</p>
                <div className="flex justify-center gap-6 mt-6 text-[11px] text-white/30 font-mono tracking-wider">
                  <span>EFFECTIVE DATE: APRIL 2026</span>
                  <span>LAST UPDATED: APRIL 2026</span>
                </div>
              </div>

              <div className="mb-12 p-6 bg-gold/5 border-l-4 border-gold rounded-r-lg">
                <h2 className="text-gold text-xs font-bold tracking-widest uppercase mb-3">Important Notice</h2>
                <p className="text-white/70 text-sm leading-relaxed">
                  This Privacy Policy governs the collection, use, storage, and disclosure of personal data by Karwai Risk Consultancy PLT. By engaging our services, visiting our website, or submitting your personal information, you acknowledge that you have read, understood, and agreed to the terms of this Policy. If you do not agree, please refrain from submitting your personal data through our platforms.
                </p>
              </div>

              <div className="space-y-12 text-white/80 leading-relaxed text-[15px]">
                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">01</span>
                    Identity of the Data Controller
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-white/10">
                          <th className="p-4 text-left font-bold text-white border border-white/10">Field</th>
                          <th className="p-4 text-left font-bold text-white border border-white/10">Details</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Business Name</td>
                          <td className="p-4 border border-white/10">Karwai Risk Consultancy PLT</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Business Type</td>
                          <td className="p-4 border border-white/10">Licensed General Insurance Intermediary</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Operating Location</td>
                          <td className="p-4 border border-white/10">Penang Island, Pulau Pinang, Malaysia</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Email</td>
                          <td className="p-4 border border-white/10">
                            <a href="mailto:karwairisks@gmail.com" className="text-gold hover:underline block">karwairisks@gmail.com</a>
                            <a href="mailto:yuming@wkwconsultancy.com" className="text-gold hover:underline block mt-1">yuming@wkwconsultancy.com</a>
                          </td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Phone / WhatsApp</td>
                          <td className="p-4 border border-white/10">+6017-983 5873</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Website</td>
                          <td className="p-4 border border-white/10">www.KarwaiRiskManagement.com</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Appointed Insurers</td>
                          <td className="p-4 border border-white/10">GEGM, MSIG, Generali, CHUBB, Etiqa, HLA, HLMT (Hong Leong MSIG Takaful)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">02</span>
                    Scope of This Policy
                  </h3>
                  <p className="mb-4 text-white/60">This Privacy Policy applies to all personal data collected by Karwai Risk Consultancy PLT through the following channels:</p>
                  <ul className="space-y-3 list-none pl-4">
                    <li className="flex items-start gap-3">
                      <span className="text-gold mt-1.5">•</span>
                      <span>Our official website and any digital forms hosted therein</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold mt-1.5">•</span>
                      <span>WhatsApp, telephone, email, and other direct communication channels</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold mt-1.5">•</span>
                      <span>Physical meetings, industry events, and networking interactions</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold mt-1.5">•</span>
                      <span>Insurance application and documentation processes conducted on your behalf</span>
                    </li>
                  </ul>
                  <p className="mt-6 text-white/60">This Policy applies to individual clients, corporate clients, and any person whose personal data is shared with us in connection with an insurance enquiry or application.</p>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">03</span>
                    Categories of Personal Data Collected
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-white/10">
                          <th className="p-4 text-left font-bold text-white border border-white/10">Category</th>
                          <th className="p-4 text-left font-bold text-white border border-white/10">Examples</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Identity Data</td>
                          <td className="p-4 border border-white/10">Full name, position or job title</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Contact Data</td>
                          <td className="p-4 border border-white/10">Email address, mobile number, office number</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Business Data</td>
                          <td className="p-4 border border-white/10">Company name, business industry, size of operations</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Insurance Data</td>
                          <td className="p-4 border border-white/10">Type of coverage required, existing policies, asset or liability details relevant to quotation</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Communication Data</td>
                          <td className="p-4 border border-white/10">Records of enquiries, correspondence, and instructions given to us</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Technical Data</td>
                          <td className="p-4 border border-white/10">Browser type, IP address, pages visited (collected automatically via analytics tools — anonymised)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">04</span>
                    Purposes of Processing
                  </h3>
                  <div className="space-y-4">
                    {[
                      { id: 1, text: "To respond to your insurance enquiry and prepare a personalised quotation on your behalf." },
                      { id: 2, text: "To submit insurance proposals and applications to our appointed insurers." },
                      { id: 3, text: "To communicate with you regarding policy terms, renewals, endorsements, claims procedures, and any amendments to your coverage." },
                      { id: 4, text: "To comply with our legal and regulatory obligations as a licensed insurance intermediary under the Financial Services Act 2013 and guidelines issued by Bank Negara Malaysia (BNM)." },
                      { id: 5, text: "To maintain accurate business records and conduct internal administration, including invoicing, reconciliation, and correspondence archiving." },
                      { id: 6, text: "To improve our advisory services through the review of anonymised and aggregated service feedback and website usage data." }
                    ].map(purpose => (
                      <div key={purpose.id} className="flex gap-6 p-4 bg-white/5 border border-white/10 rounded-lg">
                        <span className="font-mono text-xs text-gold py-1 min-w-[70px]">PURPOSE {purpose.id}</span>
                        <p className="text-sm">{purpose.text}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">05</span>
                    Disclosure of Personal Data
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-white font-bold mb-3">(a) Appointed Insurers</h4>
                      <p className="text-white/60">Your data will be shared with one or more of our appointed insurers — GEGM, MSIG, Generali, CHUBB, Etiqa, HLA, and/or HLMT (Hong Leong MSIG Takaful) — for the purpose of obtaining quotations and processing insurance applications on your behalf. Each insurer operates under their own privacy obligations and is subject to Malaysian data protection law.</p>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-3">(b) Regulatory Authorities</h4>
                      <p className="text-white/60">We may disclose personal data to Bank Negara Malaysia, the Department of Personal Data Protection (JPDP), or any other competent authority where required by law, court order, or regulatory direction.</p>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-3">(c) Professional Advisors</h4>
                      <p className="text-white/60">In limited circumstances, we may share information with legal counsel, auditors, or compliance consultants who are bound by professional confidentiality obligations.</p>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-3">(d) Service Providers</h4>
                      <p className="text-white/60">We may engage third-party service providers (e.g. website hosting, email services) who process data on our behalf. Such providers are contractually bound to process data only on our instructions and to maintain appropriate security standards.</p>
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">06</span>
                    Retention of Personal Data
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-white/10">
                          <th className="p-4 text-left font-bold text-white border border-white/10">Data Category</th>
                          <th className="p-4 text-left font-bold text-white border border-white/10">Retention Period</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Active client records</td>
                          <td className="p-4 border border-white/10">Duration of the policy relationship, plus 7 years after lapse</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Insurance application documents</td>
                          <td className="p-4 border border-white/10">7 years from date of last transaction (FSA 2013 requirement)</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Non-converting enquiry data</td>
                          <td className="p-4 border border-white/10">12 months from date of initial enquiry</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Website analytics (anonymised)</td>
                          <td className="p-4 border border-white/10">26 months (standard Google Analytics retention)</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold">Correspondence and emails</td>
                          <td className="p-4 border border-white/10">7 years from date of last correspondence</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">07</span>
                    Security of Personal Data
                  </h3>
                  <p className="mb-4">We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, loss, destruction, alteration, or disclosure. These measures include:</p>
                  <ul className="space-y-2 list-disc pl-6 mb-6 text-white/70">
                    <li>HTTPS encryption for all data transmitted through our website</li>
                    <li>Access controls limiting data access to authorised personnel only</li>
                    <li>Password-protected and encrypted storage of client records</li>
                    <li>Regular review of our data handling practices</li>
                  </ul>
                  <p className="text-white/60 italic text-sm">Whilst we take reasonable precautions, no method of electronic transmission or storage is entirely secure. We cannot guarantee the absolute security of data transmitted over the internet and do so at your own risk.</p>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">08</span>
                    Your Rights as a Data Subject
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-white/10">
                          <th className="p-4 text-left font-bold text-white border border-white/10">Right</th>
                          <th className="p-4 text-left font-bold text-white border border-white/10">What It Means</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold whitespace-nowrap">Right of Access</td>
                          <td className="p-4 border border-white/10">You may request confirmation of whether we hold your personal data, and obtain a copy of that data.</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold whitespace-nowrap">Right of Correction</td>
                          <td className="p-4 border border-white/10">You may request that inaccurate, incomplete, or outdated personal data be corrected without undue delay.</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold whitespace-nowrap">Right to Withdraw Consent</td>
                          <td className="p-4 border border-white/10">Where processing is based on consent, you may withdraw that consent at any time.</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold whitespace-nowrap">Right to Limit Processing</td>
                          <td className="p-4 border border-white/10">In certain circumstances, you may request that we restrict how we use your personal data.</td>
                        </tr>
                        <tr>
                          <td className="p-4 border border-white/10 font-bold whitespace-nowrap">Right to Complain</td>
                          <td className="p-4 border border-white/10">You have the right to lodge a complaint with the Department of Personal Data Protection (JPDP) Malaysia if you believe your rights have been violated.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">09</span>
                    Cookies and Website Analytics
                  </h3>
                  <p className="mb-4">Our website may use cookies and third-party analytics tools (such as Google Analytics) to help us understand how visitors interact with the site. These tools collect anonymised, aggregated data including:</p>
                  <ul className="space-y-2 list-disc pl-6 mb-6 text-white/70">
                    <li>Pages visited and time spent on each page</li>
                    <li>Referring website or search query</li>
                    <li>Browser type, device type, and approximate geographic region</li>
                  </ul>
                  <p className="text-white/60">This information is used solely to improve the performance and usability of our website. It does not identify you personally.</p>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">10</span>
                    Changes to This Privacy Policy
                  </h3>
                  <p className="text-white/60">We reserve the right to update or amend this Privacy Policy at any time to reflect changes in our business practices, legal obligations, or regulatory requirements. The revised Policy will be published on our website with an updated effective date.</p>
                </section>

                <section>
                  <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-4">
                    <span className="text-gold/40 font-mono text-sm">11</span>
                    Governing Law
                  </h3>
                  <p className="text-white/60">This Privacy Policy is governed by and construed in accordance with the laws of Malaysia, including but not limited to the Personal Data Protection Act 2010 and the Financial Services Act 2013.</p>
                </section>

                <section>
                  <div className="p-8 bg-white/5 border border-white/10 rounded-2xl text-center">
                    <h3 className="text-white text-lg font-bold mb-6">Contact Us</h3>
                    <p className="text-white/60 mb-6">If you have any questions, concerns, or feedback regarding this Privacy Policy or our data handling practices, please contact us at:</p>
                    <div className="space-y-2 font-mono text-sm">
                      <p className="text-white font-bold">Karwai Risk Consultancy PLT</p>
                      <p className="text-white/40">Penang Island, Pulau Pinang, Malaysia</p>
                      <p><a href="mailto:karwairisks@gmail.com" className="text-gold hover:underline">karwairisks@gmail.com</a></p>
                      <p><a href="mailto:yuming@wkwconsultancy.com" className="text-gold hover:underline">yuming@wkwconsultancy.com</a></p>
                      <p className="text-white/60">+6017-983 5873</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default PrivacyPolicy;
