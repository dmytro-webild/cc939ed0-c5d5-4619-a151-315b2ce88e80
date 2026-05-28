"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Github, Globe, Linkedin, Rocket, ShieldCheck, Star, Twitter, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="small"
        sizing="large"
        background="none"
        cardStyle="inset"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About Us",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Projects",
          id: "products",
        },
        {
          name: "Impact",
          id: "metrics",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Partners",
          id: "social-proof",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/modern-letter-s-logotype-concept_1017-9995.jpg"
      logoAlt="Group iSOURCe Logo"
      brandName="Group iSOURCe"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitKpi
      background={{
        variant: "downward-rays-animated-grid",
      }}
      title="Innovate. Create. Elevate."
      description="Group iSOURCe merges cutting-edge technology with visionary design to build immersive digital experiences. Explore our world of 3D illusions and cinematic interfaces."
      kpis={[
        {
          value: "100+",
          label: "Successful Projects",
        },
        {
          value: "150%",
          label: "Client Growth",
        },
        {
          value: "10Y",
          label: "Years of Innovation",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Explore Our Work",
          href: "#products",
        },
        {
          text: "Get in Touch",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/front-view-boy-posing-with-neon-light_23-2149596328.jpg",
          alt: "Client Testimonial 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/blue-light-background-portrait_52683-91435.jpg",
          alt: "Client Testimonial 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-portrait-with-light-effects_23-2151118101.jpg",
          alt: "Client Testimonial 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-middle-aged-woman-white-hoodie_23-2149051803.jpg",
          alt: "Client Testimonial 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-middle-aged-woman-white-hoodie_23-2149051801.jpg",
          alt: "Client Testimonial 5",
        },
      ]}
      avatarText="Trusted by leading innovators"
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-abstract-background-with-floating-cyber-particles_1048-14513.jpg"
      imageAlt="Futuristic 3D illusion of data flow"
      mediaAnimation="blur-reveal"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Innovation Driven",
          icon: Zap,
        },
        {
          type: "text-icon",
          text: "Creative Solutions",
          icon: Rocket,
        },
        {
          type: "text-icon",
          text: "Secure Platforms",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Global Reach",
          icon: Globe,
        },
        {
          type: "text-icon",
          text: "Award-Winning Design",
          icon: Star,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Who We Are"
      description="Group iSOURCe is a collective of tech innovators and creative masterminds dedicated to pushing the boundaries of digital interaction. We craft compelling visual narratives and powerful platforms that leave a lasting impression."
      metrics={[
        {
          value: "50+",
          title: "Experts Onboard",
        },
        {
          value: "99%",
          title: "Client Satisfaction",
        },
        {
          value: "120%",
          title: "Innovation Rate",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/digital-interactive-entertainment-industry-workers-working-with-cgi-game-development-creative-agency-artists-conversating-about-level-design-3d-assets-while-sitting-office-workspace_482257-42930.jpg"
      imageAlt="Group iSOURCe team collaborating on futuristic tech"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Immersive 3D Experiences",
          description: "Crafting stunning virtual environments and interactive 3D illusions that captivate audiences and provide unique user journeys.",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-light-background_23-2148132329.jpg",
          imageAlt: "Holographic data visualization",
        },
        {
          title: "Advanced AI Integration",
          description: "Leveraging artificial intelligence to build intelligent systems, automate processes, and provide personalized interactions for every user.",
          imageSrc: "http://img.b2bpic.net/free-photo/white-texture-blue-backgrund_1204-3.jpg",
          imageAlt: "Abstract secure network",
        },
        {
          title: "Cinematic UI/UX Design",
          description: "Designing user interfaces with a cinematic approach, ensuring fluid animations, intuitive navigation, and a premium visual aesthetic.",
          imageSrc: "http://img.b2bpic.net/free-photo/smartwatch-flash-sale-notification_23-2151952983.jpg",
          imageAlt: "Hand interacting with floating 3D UI",
        },
      ]}
      title="Our Core Innovations"
      description="Discover the technologies and creative solutions that set Group iSOURCe apart. We engineer experiences that captivate and perform, redefining digital possibility."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "prod-1",
          name: "Quantum Nexus Hub",
          price: "$2,500",
          variant: "Standard Edition",
          imageSrc: "http://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349182.jpg",
          imageAlt: "Quantum Nexus Hub",
        },
        {
          id: "prod-2",
          name: "Aether VR Suite",
          price: "$1,800",
          variant: "Pro Edition",
          imageSrc: "http://img.b2bpic.net/free-photo/high-tech-futuristic-gaming-virtual-reality-headset_23-2151133307.jpg",
          imageAlt: "Aether VR Suite",
        },
        {
          id: "prod-3",
          name: "Sky Guardian Drone",
          price: "$1,200",
          variant: "Advanced Model",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-landscape-dubai_23-2151339789.jpg",
          imageAlt: "Sky Guardian Drone",
        },
        {
          id: "prod-4",
          name: "Modular AI Core",
          price: "$3,000",
          variant: "Enterprise Solution",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hardware-component-background_23-2148882663.jpg",
          imageAlt: "Modular AI Core",
        },
        {
          id: "prod-5",
          name: "HoloVisualizer Pro",
          price: "$900",
          variant: "Creative Suite",
          imageSrc: "http://img.b2bpic.net/free-photo/engineers-use-green-screen-tablet-ai-neural-networks-look-data_482257-91177.jpg",
          imageAlt: "HoloVisualizer Pro",
        },
        {
          id: "prod-6",
          name: "NeuralForge Processor",
          price: "$4,000",
          variant: "Developer Kit",
          imageSrc: "http://img.b2bpic.net/free-photo/ai-powered-device-concept_23-2151924114.jpg",
          imageAlt: "NeuralForge Processor",
        },
      ]}
      title="Visionary Projects"
      description="Explore our portfolio of cutting-edge digital products and immersive experiences, crafted to transform ideas into reality with a touch of magic."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "+200%",
          title: "Revenue Growth",
          items: [
            "Achieved for clients",
            "Across various industries",
          ],
        },
        {
          id: "m2",
          value: "1M+",
          title: "Daily Active Users",
          items: [
            "Engaged across platforms",
            "Powered by our tech",
          ],
        },
        {
          id: "m3",
          value: "98%",
          title: "Performance Score",
          items: [
            "On all deployed solutions",
            "Ensuring peak efficiency",
          ],
        },
      ]}
      title="Impact & Achievements"
      description="Our commitment to innovation is reflected in the tangible results we deliver for our clients. See the numbers that speak for themselves and the future we're building."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Anya Sharma",
          role: "CEO",
          company: "Quantus Dynamics",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-black-suit-glasses-looking-front-clenching-fists-happy-excited-standing-pink-wall_141793-50799.jpg",
          imageAlt: "Anya Sharma, CEO of Quantus Dynamics",
        },
        {
          id: "t2",
          name: "Dr. Ben Carter",
          role: "Lead Scientist",
          company: "NeuralPath Labs",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-young-man-sunglasses-is-showing-aggressive-emotion-while-showing-his-teeth_613910-13106.jpg",
          imageAlt: "Dr. Ben Carter, Lead Scientist at NeuralPath Labs",
        },
        {
          id: "t3",
          name: "Chloe Zhao",
          role: "Creative Director",
          company: "Visionary Studios",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-bearded-handsome-engineer-standing-with-crossed-arms-pointing-with-index-fingers-sides-with-serious-face-isolated-white-wall_141793-15794.jpg",
          imageAlt: "Chloe Zhao, Creative Director at Visionary Studios",
        },
        {
          id: "t4",
          name: "David Ramirez",
          role: "CTO",
          company: "CyberSecure Solutions",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-adult-businesswoman-holding-tablet_23-2148452638.jpg",
          imageAlt: "David Ramirez, CTO at CyberSecure Solutions",
        },
        {
          id: "t5",
          name: "Elena Petrova",
          role: "Founder",
          company: "Synaptic Marketing",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-lady-standing-isolated-pink-neon-space-expressing-positive-emotions_176532-11527.jpg",
          imageAlt: "Elena Petrova, Founder of Synaptic Marketing",
        },
      ]}
      title="Voices of Success"
      description="Hear directly from our partners and clients about the transformative impact of working with Group iSOURCe. Their success stories fuel our passion for innovation."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Google",
        "Microsoft",
        "Apple",
        "Amazon",
        "NVIDIA",
        "Tesla",
        "IBM",
      ]}
      title="Trusted Partners"
      description="We collaborate with leading brands and innovators to deliver exceptional results. Join the league of visionaries who trust Group iSOURCe for their digital transformation."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "What kind of 3D illusions do you create?",
          content: "We specialize in developing bespoke interactive 3D environments, holographic displays, and augmented reality experiences that bring digital content to life with unparalleled depth and realism.",
        },
        {
          id: "q2",
          title: "How does your cinematic UI design differ?",
          content: "Our cinematic UI/UX design focuses on creating highly engaging and visually rich interfaces that incorporate fluid animations, dynamic transitions, and narrative elements to provide a truly immersive user journey, much like a movie.",
        },
        {
          id: "q3",
          title: "Which industries do you serve?",
          content: "Group iSOURCe partners with clients across a broad spectrum of industries including entertainment, gaming, automotive, education, healthcare, and enterprise software, all seeking cutting-edge digital innovation.",
        },
      ]}
      title="Common Questions"
      description="Find answers to the most frequently asked questions about Group iSOURCe, our services, and our unique approach to tech and creative solutions."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "glowing-orb",
      }}
      tag="Connect"
      title="Ready to Create the Future?"
      description="Partner with Group iSOURCe to bring your most ambitious digital visions to life. Let's build something extraordinary together, powered by innovation and creativity."
      buttons={[
        {
          text: "Start a Project",
          href: "#",
        },
        {
          text: "Join Our Team",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoSrc="http://img.b2bpic.net/free-photo/relaxed-young-woman-pool-with-neon-light_657883-165.jpg"
      logoAlt="Group iSOURCe Logo"
      logoText="Group iSOURCe"
      copyrightText="© 2024 Group iSOURCe. All rights reserved."
      socialLinks={[
        {
          icon: Twitter,
          href: "https://twitter.com",
          ariaLabel: "Twitter",
        },
        {
          icon: Linkedin,
          href: "https://linkedin.com",
          ariaLabel: "LinkedIn",
        },
        {
          icon: Github,
          href: "https://github.com",
          ariaLabel: "GitHub",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
