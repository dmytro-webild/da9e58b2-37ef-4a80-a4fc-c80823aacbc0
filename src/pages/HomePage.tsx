import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTabbedAccordion from '@/components/sections/faq/FaqTabbedAccordion';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import FeaturesRevealCards from '@/components/sections/features/FeaturesRevealCards';
import HeroBillboardBrand from '@/components/sections/hero/HeroBillboardBrand';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';
import { Award, CheckCircle, Shield, Star, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardBrand
      brand="Clean REK ⚡️"
      description="Professional Cleaning. Powerful Results."
      primaryButton={{
        text: "Get a Free Quote",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Call Now",
        href: "tel:5145550123",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-woman-cleaning-indoors_23-2150454567.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutFeaturesSplit
      tag="About Us"
      title="Quebec's Commercial Cleaning Experts"
      description="Clean REK provides high-end sanitation and maintenance for businesses across Quebec. We ensure your spaces are clean, safe, and professional."
      items={[
        {
          icon: Shield,
          title: "Verified Quality",
          description: "Rigorous standards for every clean.",
        },
        {
          icon: Zap,
          title: "Speed & Precision",
          description: "Powerful results in record time.",
        },
        {
          icon: Award,
          title: "Certified Pros",
          description: "Safe, professional cleaning methods.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-servant-cleaning-house_23-2149587672.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesImageBento
      tag="Our Services"
      title="Comprehensive Cleaning Solutions"
      description="From retail store floors to complex kitchen exhaust systems, we handle it all."
      items={[
        {
          title: "Office Cleaning",
          description: "Detailed office space care.",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-cleaning-service-people-working-together-office_23-2150520589.jpg",
        },
        {
          title: "Clinic Cleaning",
          description: "Sterile clinic environments.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-medical-mask-gloves-with-blank-phone_23-2148779129.jpg",
        },
        {
          title: "Exhaust Cleaning",
          description: "Professional hood & duct services.",
          imageSrc: "http://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580572.jpg",
        },
        {
          title: "Warehouse Cleaning",
          description: "Large scale facility care.",
          imageSrc: "http://img.b2bpic.net/free-photo/advanced-diagnostic-lab-with-metallic-equipment-sterile-testing-environment_482257-124278.jpg",
        },
        {
          title: "Construction Cleaning",
          description: "Post-build deep cleaning.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-operating-special-equipment-cleaning-construction-site_259150-57675.jpg",
        },
        {
          title: "Tech Equipment",
          description: "Electronics safety methods.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-female-technician-with-soldering-iron-electronics-motherboard_23-2148816366.jpg",
        },
        {
          title: "Air Systems",
          description: "Ventilation hygiene experts.",
          imageSrc: "http://img.b2bpic.net/free-photo/workers-using-hvac-manifold-indicators_482257-92534.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="gallery" data-section="gallery">
    <SectionErrorBoundary name="gallery">
          <FeaturesRevealCards
      tag="Gallery"
      title="Before & After Results"
      description="See the Clean REK difference in our professional results."
      items={[
        {
          title: "Hood System",
          description: "Before: Grease build-up. After: Pristine metal.",
          imageSrc: "http://img.b2bpic.net/free-photo/lemon-being-cut_23-2147959047.jpg",
        },
        {
          title: "Flooring",
          description: "Before: High traffic. After: Polished mirror.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-cleaning-home_23-2150453343.jpg",
        },
        {
          title: "Ventilation",
          description: "Before: Dust-choked. After: Clear airflow.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-using-dry-shampoo-home_23-2150689700.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsIconCards
      tag="Success Metrics"
      title="Trusted by Leaders"
      metrics={[
        {
          icon: CheckCircle,
          title: "Clients Served",
          value: "500+",
        },
        {
          icon: Star,
          title: "Avg Rating",
          value: "4.9/5",
        },
        {
          icon: Zap,
          title: "Fast Turnarounds",
          value: "24/7",
        },
      ]}
      textAnimation="fade-blur"
      description="Description"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialTrustCard
      quote="Clean REK has completely transformed the cleanliness of our kitchen exhaust system. Extremely professional and reliable results."
      rating={5}
      author="Mark D., Restaurant Owner"
      avatars={[
        {
          name: "Client 1",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-young-businessman-with-his-arms-crossed_23-2148176206.jpg",
        },
        {
          name: "Client 2",
          imageSrc: "http://img.b2bpic.net/free-photo/concentrated-young-afro-american-barber-wearing-uniform-holding-clipboard-writing-it-with-pencil-isolated-olive-green-wall-with-copy-space_141793-112819.jpg",
        },
        {
          name: "Client 3",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-mid-adult-female-leader-standing-smiling_1262-15051.jpg",
        },
        {
          name: "Client 4",
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-tablet-working-logistic_23-2148886823.jpg",
        },
        {
          name: "Client 5",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-working-laptop-sitting-office-suit-waiting-client-preparing-documentation_1258-194491.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTabbedAccordion
      tag="Support"
      title="Frequently Asked Questions"
      categories={[
        {
          name: "General",
          items: [
            {
              question: "Are you fully insured?",
              answer: "Yes, we carry full liability and work-safety insurance for all staff.",
            },
            {
              question: "Where do you operate?",
              answer: "We serve all major commercial hubs throughout the Quebec region.",
            },
          ],
        },
        {
          name: "Services",
          items: [
            {
              question: "What methods are used for electronics?",
              answer: "We use specialized anti-static, safe-professional dry methods for all sensitive gear.",
            },
          ],
        },
      ]}
      textAnimation="fade-blur"
      description="Description"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Contact Us"
      text="Ready to get powerful, professional results?"
      primaryButton={{
        text: "Get Free Quote",
        href: "#",
      }}
      secondaryButton={{
        text: "Call Now",
        href: "tel:5145550123",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
