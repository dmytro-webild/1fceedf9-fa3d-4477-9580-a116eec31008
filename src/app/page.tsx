"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroBillboardScroll from "@/components/sections/hero/HeroBillboardScroll";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import FaqSplitMedia from "@/components/sections/faq/FaqSplitMedia";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Award, CheckCircle, Hammer, HandshakeIcon, HelpCircle, Image, MapPin, Phone, Star, Zap, Wrench } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="small"
      sizing="mediumLargeSizeMediumTitles"
      background="none"
      cardStyle="layered-gradient"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Fresno Roofing Experts"
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Projects", id: "gallery" },
            { name: "Testimonials", id: "testimonials" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          bottomLeftText="Fresno, California"
          bottomRightText="contact@fresnoroofingexperts.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Fresno's Trusted Roofing Experts"
          description="Quality Roof Installation, Repairs, and Inspections Across the Central Valley. Licensed, insured, and dedicated to protecting your home with superior craftsmanship."
          background={{ variant: "plain" }}
          tag="Premium Roofing Services"
          tagIcon={Hammer}
          tagAnimation="slide-up"
          buttons={[
            { text: "Get a Free Estimate", href: "#contact" },
            { text: "Call Now", href: "tel:+15559876543" }
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="http://img.b2bpic.net/free-photo/factory-workers-protective-equipment-standing-production-hall-sharing-ideas_342744-247.jpg"
          imageAlt="Professional roofers installing shingles on residential roof"
          ariaLabel="Hero section showcasing professional roofing services"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Fresno Roofing Experts"
          description={[
            "We are a family-owned roofing company proudly serving Fresno and the Central Valley with high-quality roofing services, honest pricing, and dependable craftsmanship. With over 20 years of experience in the roofing industry, our team has built a reputation for excellence and customer satisfaction.",            "Our commitment to quality extends from the materials we use to the skilled professionals who install them. We believe in transparent communication, detailed inspections, and delivering results that protect your investment for decades to come. Whether you need routine maintenance, emergency repairs, or a complete roof replacement, we're here to help."
          ]}
          buttons={[
            { text: "Learn More About Our Services", href: "#services" }
          ]}
          buttonAnimation="blur-reveal"
          showBorder={false}
          useInvertedBackground={false}
          ariaLabel="About our roofing company and expertise"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardOne
          title="Our Roofing Services"
          description="We provide comprehensive roofing solutions tailored to residential and commercial properties throughout the Central Valley."
          tag="Complete Roofing Solutions"
          tagIcon={Wrench}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Schedule an Inspection", href: "#contact" }
          ]}
          buttonAnimation="blur-reveal"
          features={[
            {
              title: "Roof Installation",              description: "Professional installation of new roofing systems using quality materials and expert craftsmanship. We handle residential and commercial projects with precision.",              imageSrc: "http://img.b2bpic.net/free-photo/long-shot-men-working-roof-together_23-2149343676.jpg",              imageAlt: "Professional roof installation with quality shingles"
            },
            {
              title: "Roof Repair",              description: "Fast, reliable roof repairs for leaks, damaged shingles, and weather damage. We identify issues quickly and provide lasting solutions.",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-painting-car-door_23-2149714299.jpg",              imageAlt: "Expert roof repair service fixing damaged areas"
            },
            {
              title: "Roof Replacement",              description: "Complete roof replacement services when repair isn't enough. We remove old materials and install modern, durable roofing systems.",              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-wearing-protection-helmet_23-2149343634.jpg?_wi=1",              imageAlt: "Complete roof replacement installation"
            },
            {
              title: "Roof Inspections",              description: "Thorough roof inspections to assess condition and identify potential problems. Detailed reports help you plan maintenance or repairs.",              imageSrc: "http://img.b2bpic.net/free-photo/back-view-man-with-construction-plan_23-2148269822.jpg",              imageAlt: "Professional roof inspection assessment"
            },
            {
              title: "Commercial Roofing",              description: "Specialized commercial roofing services for businesses, including maintenance plans and emergency response protocols.",              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-wearing-protection-helmet-outdoors_23-2149343635.jpg",              imageAlt: "Commercial roofing installation and maintenance"
            },
            {
              title: "Emergency Repairs",              description: "24/7 emergency roof repair service for storm damage and urgent issues. We respond quickly to protect your property.",              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-wearing-protection-helmet_23-2149343634.jpg?_wi=2",              imageAlt: "Emergency roof repair service for storm damage"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Our roofing services and offerings"
        />
      </div>

      <div id="why-choose-us" data-section="why-choose-us">
        <MetricCardThree
          title="Why Choose Fresno Roofing Experts"
          description="We stand out in the roofing industry through our commitment to quality, transparency, and customer satisfaction. Here's what sets us apart."
          tag="Trust & Expertise"
          tagIcon={Award}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Get Your Free Estimate Today", href: "#contact" }
          ]}
          buttonAnimation="blur-reveal"
          metrics={[
            { id: "licensed", icon: CheckCircle, title: "Licensed & Insured", value: "Full Coverage" },
            { id: "local", icon: MapPin, title: "Locally Owned", value: "Fresno-Based" },
            { id: "experience", icon: Hammer, title: "20+ Years", value: "Experience" },
            { id: "quality", icon: Star, title: "Quality Materials", value: "Premium Brands" },
            { id: "honest", icon: HandshakeIcon, title: "Honest Estimates", value: "No Hidden Costs" },
            { id: "fast", icon: Zap, title: "Fast Turnaround", value: "Quick Service" }
          ]}
          animationType="slide-up"
          carouselMode="buttons"
          textboxLayout="default"
          useInvertedBackground={true}
          ariaLabel="Why customers choose our roofing company"
        />
      </div>

      <div id="gallery" data-section="gallery">
        <ProductCardOne
          title="Our Project Gallery"
          description="See our recent roofing projects showcasing professional installation, quality materials, and satisfied customers across the Central Valley."
          tag="Completed Projects"
          tagIcon={Image}
          tagAnimation="blur-reveal"
          products={[
            {
              id: "proj-1",              name: "Residential Roof Installation",              price: "Fresno",              imageSrc: "http://img.b2bpic.net/free-photo/roof-pattern_74190-4523.jpg",              imageAlt: "Beautiful finished residential roof installation"
            },
            {
              id: "proj-2",              name: "Before & After Transformation",              price: "Clovis",              imageSrc: "http://img.b2bpic.net/free-photo/vertical-selective-focus-shot-wooden-fence_181624-56303.jpg",              imageAlt: "Before and after roof replacement project"
            },
            {
              id: "proj-3",              name: "Professional Installation",              price: "Visalia",              imageSrc: "http://img.b2bpic.net/free-photo/building-construction-worker-site-with-architect_23-2149124290.jpg",              imageAlt: "Experienced crew working on roof installation"
            },
            {
              id: "proj-4",              name: "Fleet & Equipment",              price: "Central Valley",              imageSrc: "http://img.b2bpic.net/free-photo/man-working-roof-medium-shot_23-2149343644.jpg",              imageAlt: "Professional roofing company truck and equipment"
            },
            {
              id: "proj-5",              name: "Aerial Project View",              price: "Madera",              imageSrc: "http://img.b2bpic.net/free-photo/hotel_1127-4045.jpg",              imageAlt: "Aerial view of completed roofing project"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Gallery of completed roofing projects"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Customers Say"
          description="Read testimonials from satisfied homeowners and businesses in Fresno and the Central Valley who trust our roofing expertise."
          tag="Customer Reviews"
          tagIcon={Star}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Start Your Project", href: "#contact" }
          ]}
          buttonAnimation="blur-reveal"
          testimonials={[
            {
              id: "testimonial-1",              name: "Sarah Martinez",              handle: "Fresno Homeowner",              testimonial: "Fresno Roofing Experts replaced our entire roof and did an outstanding job. The team was professional, punctual, and the quality of work exceeded our expectations. Highly recommended!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-man_23-2148514859.jpg",              imageAlt: "Sarah Martinez, satisfied roofing customer"
            },
            {
              id: "testimonial-2",              name: "James Chen",              handle: "Business Owner, Clovis",              testimonial: "We needed emergency roof repairs after a storm. These guys responded within hours and fixed the problem efficiently. Great communication and fair pricing. Thank you!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/middle-aged-hispanic-business-person_23-2151098593.jpg",              imageAlt: "James Chen, commercial client"
            },
            {
              id: "testimonial-3",              name: "Lisa Anderson",              handle: "Visalia Resident",              testimonial: "Best roofing company I've worked with. The inspection was thorough, the estimate was honest, and the installation was flawless. They truly care about their customers.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/upbeat-saleswoman-hired-explain-vehicle-pricing-options-clients_482257-118422.jpg",              imageAlt: "Lisa Anderson, residential customer"
            },
            {
              id: "testimonial-4",              name: "Robert Garcia",              handle: "Property Manager, Tulare",              testimonial: "Managing multiple properties, I need reliable roofing contractors. These professionals handle our maintenance perfectly and respond quickly to issues. Best in the area!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/successful-man-pointing-camera-with-finger_1262-3118.jpg",              imageAlt: "Robert Garcia, property manager testimonial"
            }
          ]}
          showRating={true}
          animationType="slide-up"
          carouselMode="buttons"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Customer testimonials and reviews"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find answers to common questions about our roofing services, pricing, warranty, and the process."
          tag="Customer Support"
          tagIcon={HelpCircle}
          tagAnimation="blur-reveal"
          faqs={[
            {
              id: "faq-1",              title: "How long does a roof typically last?",              content: "Most asphalt shingle roofs last 15-20 years, while metal roofs can last 40-70 years depending on climate and maintenance. We recommend inspections every 2-3 years to catch issues early."
            },
            {
              id: "faq-2",              title: "Do you offer warranties on your work?",              content: "Yes, we provide comprehensive workmanship warranties on all installations and repairs. Material warranties vary by product and brand. Ask us about the specific coverage for your project."
            },
            {
              id: "faq-3",              title: "How much does a roof inspection cost?",              content: "Professional roof inspections typically cost $150-$300 depending on roof size and condition. If you hire us for work, the inspection fee can often be applied to your project."
            },
            {
              id: "faq-4",              title: "Can you repair individual shingles or do I need a full replacement?",              content: "We can often repair small areas by replacing a few shingles. However, if multiple areas are damaged or your roof is aging, replacement may be more cost-effective and durable long-term."
            },
            {
              id: "faq-5",              title: "How quickly can you schedule emergency repairs?",              content: "For emergency roof repairs, we typically respond within 4-6 hours. We offer 24/7 emergency service to protect your property from storm damage and leaks."
            },
            {
              id: "faq-6",              title: "What areas of the Central Valley do you service?",              content: "We proudly serve Fresno, Clovis, Madera, Visalia, Tulare, and surrounding Central Valley communities. Contact us to confirm service availability for your location."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/mid-section-view-two-businessman-with-folder-clipboard_23-2147839930.jpg"
          imageAlt="Professional roof inspection by expert contractor"
          mediaAnimation="blur-reveal"
          mediaPosition="right"
          faqsAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="smooth"
          showCard={true}
          ariaLabel="Frequently asked questions about roofing services"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Ready to Protect Your Home?"
          title="Get Your Free Roofing Estimate"
          description="Contact Fresno Roofing Experts today for a professional inspection and honest estimate. Our team is ready to answer your questions and help you with any roofing needs."
          tagIcon={Phone}
          tagAnimation="blur-reveal"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/adult-men-working-together-project_23-2148483886.jpg"
          imageAlt="Professional roofer discussing roof project with homeowner"
          mediaAnimation="blur-reveal"
          mediaPosition="right"
          inputPlaceholder="Enter your email address"
          buttonText="Request Free Estimate"
          termsText="By submitting this form, you agree to be contacted about your roofing project. We respect your privacy and will never share your information."
          ariaLabel="Contact form to request roofing estimate"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Fresno Roofing Experts"
          columns={[
            {
              title: "Services",              items: [
                { label: "Roof Installation", href: "#services" },
                { label: "Roof Repair", href: "#services" },
                { label: "Roof Replacement", href: "#services" },
                { label: "Inspections", href: "#services" },
                { label: "Emergency Repairs", href: "#services" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Our Projects", href: "#gallery" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "FAQ", href: "#faq" },
                { label: "Contact Us", href: "#contact" }
              ]
            },
            {
              title: "Service Areas",              items: [
                { label: "Fresno", href: "#" },
                { label: "Clovis", href: "#" },
                { label: "Madera", href: "#" },
                { label: "Visalia", href: "#" },
                { label: "Tulare", href: "#" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Phone: (559) 987-6543", href: "tel:+15599876543" },
                { label: "Email: info@fresnoroofing.com", href: "mailto:info@fresnoroofing.com" },
                { label: "Address: Fresno, CA", href: "#" },
                { label: "Hours: Mon-Sat 7AM-6PM", href: "#" },
                { label: "Emergency: 24/7 Available", href: "tel:+15599876543" }
              ]
            }
          ]}
          copyrightText="© 2025 Fresno Roofing Experts. All rights reserved. Licensed & Insured."
          ariaLabel="Site footer with company information and links"
        />
      </div>
    </ThemeProvider>
  );
}