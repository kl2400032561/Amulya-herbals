import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContactForm } from "./ContactForm";

export const metadata = {
  title: "Contact Us | Amulya Herbals",
  description: "Get in touch with the Amulya Herbals team for support, wholesale inquiries, or Ayurvedic consultations.",
};

export default function ContactPage() {
  return (
    <div className="bg-[var(--color-ivory)] min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-[var(--color-charcoal)] mb-6">
            Get in Touch
          </h1>
          <div className="w-24 h-1 bg-[var(--color-secondary)] mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Whether you have a question about our herbs, need help with an order, or want to explore wholesale, we're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Details (Left Side) */}
          <div className="bg-[var(--color-primary)] text-white p-10 md:p-12 rounded-3xl shadow-xl">
            <h2 className="font-serif text-3xl font-bold mb-8">Contact Information</h2>
            <p className="text-white/80 mb-10 leading-relaxed">
              Fill out the form and our Ayurvedic support team will get back to you within 24 hours.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-[var(--color-accent)]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Phone</h3>
                  <p className="text-white/80">+91 98765 43210</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-[var(--color-accent)]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email</h3>
                  <p className="text-white/80">namaste@amulyaherbals.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-[var(--color-accent)]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Headquarters</h3>
                  <p className="text-white/80">123 Ayurveda Marg,<br/>Banjara Hills, Hyderabad,<br/>Telangana 500034</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full">
                  <Clock className="w-6 h-6 text-[var(--color-accent)]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Support Hours</h3>
                  <p className="text-white/80">Monday - Friday<br/>9:00 AM - 6:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Right Side) */}
          <ContactForm />

        </div>
      </div>
    </div>
  );
}
