import { getTreatment } from "@/data/treatments";
import { formatPrice } from "@/lib/utils";

const inClinic = formatPrice(getTreatment("consultation")?.price ?? null);
const online = formatPrice(getTreatment("virtual-consultation")?.price ?? null);

export const generalFaqs = [
  {
    q: "I'm not sure which treatment I need. Where do I start?",
    a: `Book a consultation. We'll examine your skin, talk through your goals and recommend a plan. It's ${inClinic} at the clinic or ${online} online.`,
  },
  {
    q: "How does booking work?",
    a: "Choose a treatment and a preferred day and time on our booking page. Your request comes straight to our team, and we'll contact you to confirm your appointment. You'll also receive an email confirming we've received it.",
  },
  {
    q: "How do I pay?",
    a: "We don't take payment on the website. Once we confirm your appointment, we'll arrange payment with you directly.",
  },
  {
    q: "Do you treat men?",
    a: "Yes, everyone is welcome. Our Gentleman's Facial is designed specifically for men's skin.",
  },
];
