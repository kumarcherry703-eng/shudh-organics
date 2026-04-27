import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import { courses, getWhatsAppLink, PHONE_NUMBER } from "@/data/products";
import { Phone, MapPin, Globe, Clock } from "lucide-react";

const Courses = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">
      {/* Hero */}
      <section className="bg-primary py-12 md:py-20">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Cosmetics Making Masterclass
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg mb-2">
            Beginner to Advanced — Start Your Own Beauty Brand
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm text-primary-foreground/70">
            <span className="flex items-center gap-1"><Globe className="w-4 h-4" /> Online + Live Classes</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 2 Weeks Duration</span>
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Telangana, India</span>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="container py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {courses.map((c, i) => (
            <CourseCard key={c.id} course={c} highlight={i === 2} />
          ))}
        </div>
      </section>

      {/* Info */}
      <section className="bg-secondary/50 py-12 md:py-16">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">Limited Seats — Enroll Now!</h2>
          <p className="text-muted-foreground mb-6">Available in Telugu, English & Hindi</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${PHONE_NUMBER}`} className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold">
              <Phone className="w-4 h-4" /> Call: {PHONE_NUMBER}
            </a>
            <a
              href={getWhatsAppLink("Hi! I want to enroll in the Cosmetics Masterclass.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary/5 transition"
            >
              WhatsApp: 9346896536
            </a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppFAB />
  </div>
);

export default Courses;
