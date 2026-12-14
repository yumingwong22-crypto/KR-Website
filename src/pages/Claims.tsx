import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, AlertTriangle, HelpCircle, 
  ChevronRight, ArrowLeft, ShieldCheck, 
  FileText, Phone, Mail, MessageSquare, Clock 
} from 'lucide-react';
import { claimsProcess } from '../data/knowledge';

export default function ClaimsPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero Header */}
      <section className="bg-navy py-24 px-[5%] relative overflow-hidden">
        <div className="absolute inset-0 hero-bg-grid opacity-20" />
        <div className="relative z-10 max-w-4xl">
          <div className="flex items-center gap-2.5 font-mono text-[10px] text-gold tracking-[0.18em] uppercase mb-6">
            <span className="w-8 h-px bg-gold" />
            Claims Advocacy
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-8 leading-tight">
            We will be there<br />
            <em className="italic text-gold-light not-italic">when it counts.</em>
          </h1>
          <p className="text-xl text-white/70 leading-relaxed max-w-2xl">
            A policy is only as good as the claim experience. We stand between you and the insurer at claim time — representing your interest and ensuring a fair settlement.
          </p>
        </div>
      </section>

      <div className="px-[5%] py-20 grid lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-20">
          {/* How to Notify */}
          <section>
            <h2 className="text-3xl font-serif font-bold text-navy mb-10">How to Notify a Claim</h2>
            <div className="space-y-8">
              {claimsProcess.steps.map((step, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-gold flex items-center justify-center text-white font-serif font-bold text-xl shrink-0 group-hover:bg-gold transition-colors">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-2">{step.title}</h3>
                    <p className="text-slate leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Document Checklist */}
          <section className="bg-white p-12 rounded-2xl border border-navy/5 shadow-sm">
            <h2 className="text-3xl font-serif font-bold text-navy mb-10 flex items-center gap-4">
              <FileText className="text-gold" size={32} />
              What Documents to Prepare
            </h2>
            <div className="grid md:grid-cols-2 gap-10">
              {claimsProcess.documents.map((category, idx) => (
                <div key={idx}>
                  <h3 className="text-lg font-bold text-navy mb-4 border-b border-navy/5 pb-2">{category.type}</h3>
                  <ul className="space-y-3">
                    {category.docs.map((doc, dIdx) => (
                      <li key={dIdx} className="text-sm text-slate flex items-start gap-2">
                        <CheckCircle2 className="text-gold-light mt-0.5" size={14} />
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Response Time Commitment */}
          <section className="bg-gold p-12 rounded-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Clock size={120} />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl font-serif font-bold mb-6">Our Response Commitment</h2>
              <p className="text-xl font-medium leading-relaxed italic">
                "{claimsProcess.commitment}"
              </p>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          <div className="bg-navy p-10 rounded-2xl text-white sticky top-28">
            <h3 className="text-2xl font-serif font-bold mb-8">Urgent Claims</h3>
            <p className="text-white/60 text-sm mb-10 leading-relaxed">
              For emergency claims outside of office hours, please contact our 24/7 WhatsApp hotline.
            </p>
            <div className="space-y-6">
              <a href="https://wa.me/60179835873" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40">WhatsApp Hotline</div>
                  <div className="text-lg font-bold">+6017-983 5873</div>
                </div>
              </a>
              <a href="tel:+60179835873" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40">Direct Call</div>
                  <div className="text-lg font-bold">+6017-983 5873</div>
                </div>
              </a>
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold shrink-0">
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Email Claims Desk</div>
                  <a href="mailto:karwairisks@gmail.com" className="block text-sm font-bold text-white hover:text-gold transition-colors truncate">
                    karwairisks@gmail.com
                  </a>
                  <a href="mailto:yuming@wkwconsultancy.com" className="block text-sm font-bold text-white/80 hover:text-gold transition-colors truncate mt-0.5">
                    yuming@wkwconsultancy.com
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-12 border-t border-white/10">
              <h4 className="text-[10px] font-mono text-gold tracking-widest uppercase mb-6">Claims Advocacy</h4>
              <p className="text-xs text-white/40 leading-relaxed">
                We act as your advocate, not the insurer's. We ensure that your claim is processed fairly and that you receive the maximum settlement you are entitled to under your policy.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
