import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import { PHONE_NUMBER, getWhatsAppLink } from "@/data/products";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";

const Contact = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">
      <section className="bg-primary py-12 md:py-20">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">Contact Us</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            We'd love to hear from you! Reach out via WhatsApp for the fastest response.
          </p>
        </div>
      </section>

      <section className="container py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="space-y-6">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Get In Touch</h2>

            <a
              href={getWhatsAppLink("Hi! I'd like to inquire about Shudh Organix products.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-card rounded-xl border border-border hover:shadow-elegant transition group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">WhatsApp</h3>
                <p className="text-sm text-muted-foreground">9346896536</p>
              </div>
            </a>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex items-center gap-4 p-5 bg-card rounded-xl border border-border hover:shadow-elegant transition group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Phone</h3>
                <p className="text-sm text-muted-foreground">{PHONE_NUMBER}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 bg-card rounded-xl border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Location</h3>
                <p className="text-sm text-muted-foreground">Telangana, India</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5 bg-card rounded-xl border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Business Hours</h3>
                <p className="text-sm text-muted-foreground">Mon - Sat: 9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl border border-border p-6 md:p-8">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-2">Send a Message</h2>
            <p className="text-sm text-muted-foreground mb-6">Fill out the form and we'll get back to you on WhatsApp.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const name = fd.get("name") as string;
                const message = fd.get("message") as string;
                const msg = `Hi! I'm ${name}.\n\n${message}`;
                window.open(getWhatsAppLink(msg), "_blank");
              }}
              className="space-y-4"
            >
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Name</label>
                <input name="name" required className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                <input name="phone" type="tel" className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" placeholder="Your phone number" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
                <textarea name="message" required rows={4} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring outline-none resize-none" placeholder="How can we help you?" />
              </div>
              <button type="submit" className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition">
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppFAB />
  </div>
);

export default Contact;
