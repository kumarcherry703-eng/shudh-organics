import type { Course } from "@/data/products";
import { getWhatsAppLink } from "@/data/products";
import { BookOpen, Clock, Globe, MessageCircle } from "lucide-react";

interface CourseCardProps {
  course: Course;
  highlight?: boolean;
}

const CourseCard = ({ course, highlight }: CourseCardProps) => {
  const whatsappMsg = `Hi! I'm interested in the *${course.name}* (₹${course.price}).\n\nPlease share enrollment details.`;

  return (
    <div
      className={`rounded-xl p-6 md:p-8 border transition-all duration-300 hover:-translate-y-1 flex flex-col h-full ${
        highlight
          ? "border-accent bg-accent/5 shadow-card-hover ring-2 ring-accent/30"
          : "border-border bg-card shadow-elegant"
      }`}
    >
      {highlight && (
        <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full mb-4">
          Most Popular
        </span>
      )}
      <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-2">{course.name}</h3>
      <p className="text-sm text-muted-foreground mb-4">{course.description}</p>

      <div className="flex items-baseline gap-2 mb-6">
        <span className="text-3xl font-bold text-primary">₹{course.price.toLocaleString()}</span>
        {course.originalPrice && (
          <span className="text-lg text-muted-foreground line-through">₹{course.originalPrice.toLocaleString()}</span>
        )}
      </div>

      <ul className="space-y-2 mb-6">
        {course.topics.map((t, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-foreground">
            <span className="text-accent mt-0.5">✦</span> {t}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3 mb-6 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
        <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> {course.mode}</span>
        <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {course.languages.join(", ")}</span>
      </div>

      <a
        href={getWhatsAppLink(whatsappMsg)}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-auto flex items-center justify-center gap-2 w-full py-3 rounded-lg font-semibold text-sm transition ${
          highlight
            ? "bg-accent text-accent-foreground hover:opacity-90"
            : "bg-primary text-primary-foreground hover:opacity-90"
        }`}
      >
        <MessageCircle className="w-4 h-4" />
        Enroll via WhatsApp
      </a>
    </div>
  );
};

export default CourseCard;
