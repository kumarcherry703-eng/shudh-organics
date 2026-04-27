import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import logo from "@/assets/logo.png";
import { Leaf, Heart, Award, Users } from "lucide-react";

const About = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">
      <section className="bg-primary py-12 md:py-20">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">About Shudh Organix</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">Pure · Hygiene · Honest</p>
        </div>
      </section>

      <section className="container py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img src={logo} alt="Shudh Organix" className="w-48 md:w-64 mx-auto" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Shudh Organix was born from a passion for natural, chemical-free beauty products. Founded by a certified cosmetic formulator,
                we believe that skincare should be pure, safe, and honest — free from harsh chemicals and synthetic additives.
              </p>
              <p>
                Every product is handmade with love using carefully sourced natural ingredients — from cold-pressed oils and plant butters
                to traditional Indian herbs that have been used for centuries.
              </p>
              <p>
                Beyond products, we're on a mission to empower others through our Cosmetics Masterclass. We teach aspiring entrepreneurs
                how to formulate and launch their own beauty brands, sharing our knowledge and expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-12 md:py-20">
        <div className="container">
          <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground text-center mb-12">What Makes Us Different</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Leaf, title: "100% Natural", desc: "No chemicals, preservatives, or synthetic colors" },
              { icon: Heart, title: "Handmade", desc: "Each product crafted with personal care and attention" },
              { icon: Award, title: "Certified", desc: "Formulated by a certified cosmetic formulator" },
              { icon: Users, title: "Community", desc: "Teaching & empowering beauty entrepreneurs" },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-card rounded-xl border border-border">
                <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppFAB />
  </div>
);

export default About;
