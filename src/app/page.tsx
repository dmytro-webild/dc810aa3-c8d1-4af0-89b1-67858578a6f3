"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TeamCardTen from '@/components/sections/team/TeamCardTen';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Heart, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeMediumTitles"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Gallery",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="For Maa"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "plain",
      }}
      title="Celebrating Amrita Pandey"
      description="A digital tribute honoring the love, grace, and strength of the most wonderful woman in our lives this Mother's Day."
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-geometrical-cupboards_23-2148518398.jpg?_wi=1"
      imageAlt="elegant floral background soft pink"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="The Heart of Our Home"
      description="Amrita Pandey is a symbol of endless love and unwavering support. Her journey is a testament to the power of kindness and strength. This site is a small token of gratitude for everything she does."
      bulletPoints={[
        {
          title: "Endless Love",
          description: "Always there with a smile and warmth.",
        },
        {
          title: "Strength & Grace",
          description: "Handling life with wisdom and dignity.",
        },
        {
          title: "Family First",
          description: "Building a home filled with laughter and care.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/family-with-little-son-autumn-park_1157-22267.jpg?_wi=1"
      mediaAnimation="slide-up"
      imageAlt="mother smiling warm portrait"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Precious Memories",
          description: "Captured moments of joy and togetherness.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/great-composition-with-slate-books-decorative-flower_23-2147624911.jpg",
              imageAlt: "cherished memory frame",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/gentle-stylish-couple-are-having-walk-autumn-park_1157-14236.jpg",
              imageAlt: "warm embrace home",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/spring-background-mothers-white-flowers_1303-2019.jpg",
              imageAlt: "flowers bouquet elegant gift",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-geometrical-cupboards_23-2148518398.jpg?_wi=2",
          imageAlt: "cherished memory frame",
        },
        {
          title: "Kindness Defined",
          description: "Her daily acts of love define our world.",
          bentoComponent: "reveal-icon",
          icon: Heart,
          imageSrc: "http://img.b2bpic.net/free-photo/family-with-little-son-autumn-park_1157-22267.jpg?_wi=2",
          imageAlt: "cherished memory frame",
        },
        {
          title: "Support System",
          description: "She is our rock in every storm.",
          bentoComponent: "reveal-icon",
          icon: Shield,
          imageSrc: "http://img.b2bpic.net/free-photo/half-profile-image-cheerful-attractive-middle-aged-woman-with-short-gray-hair-wrinkles-having-fun-laughing-joke-smiling-broadly-camera_343059-1891.jpg?_wi=1",
          imageAlt: "cherished memory frame",
        },
      ]}
      title="Moments We Cherish"
      description="A collection of memories that showcase the beauty of life with our beloved mother."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="A Life of Impact"
      tag="Milestones"
      metrics={[
        {
          id: "m1",
          value: "100%",
          description: "Unconditional Love",
        },
        {
          id: "m2",
          value: "∞",
          description: "Support Provided",
        },
        {
          id: "m3",
          value: "365",
          description: "Days of Warmth",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Family Member",
          role: "Supporter",
          company: "Home",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/half-profile-image-cheerful-attractive-middle-aged-woman-with-short-gray-hair-wrinkles-having-fun-laughing-joke-smiling-broadly-camera_343059-1891.jpg?_wi=2",
          imageAlt: "portrait elderly woman smiling",
        },
        {
          id: "2",
          name: "Loving Child",
          role: "Inspired",
          company: "Life",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/family-park_1157-8599.jpg",
          imageAlt: "portrait daughter smiling",
        },
        {
          id: "3",
          name: "Beloved Son",
          role: "Grateful",
          company: "Life",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-family-with-daughter-meadow_1303-24402.jpg",
          imageAlt: "portrait adult son smiling",
        },
        {
          id: "4",
          name: "Close Friend",
          role: "Friend",
          company: "Society",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-touching-chin-posing-camera-city-park_1262-20572.jpg",
          imageAlt: "cheerful friend smiling",
        },
        {
          id: "5",
          name: "Relative",
          role: "Admirer",
          company: "Community",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-soaking-up-sun-with-blanket-while-out-nature_23-2148648046.jpg",
          imageAlt: "portrait elderly woman smiling",
        },
      ]}
      kpiItems={[
        {
          value: "100%",
          label: "Love",
        },
        {
          value: "5/5",
          label: "Impact",
        },
        {
          value: "Always",
          label: "Support",
        },
      ]}
      title="Voices of Love"
      description="Words from the people who cherish her the most."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTen
      useInvertedBackground={true}
      title="The People Who Love You"
      tag="Our Family"
      members={[
        {
          id: "tm1",
          name: "Loving Family",
          imageSrc: "http://img.b2bpic.net/free-photo/mummy-is-covering-daughter-by-scarf_329181-20618.jpg",
          imageAlt: "mother smiling warm portrait",
        },
        {
          id: "tm2",
          name: "Beloved Friends",
          imageSrc: "http://img.b2bpic.net/free-photo/cute-smiling-curly-woman-lean-wall_176420-16738.jpg",
          imageAlt: "cheerful friend smiling",
        },
        {
          id: "tm3",
          name: "Support Network",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-smiling-flirty-glance-closeup-portrait-blonde-model-with-ideal-skin-cyrly-hair_633478-1087.jpg",
          imageAlt: "portrait daughter smiling",
        },
        {
          id: "tm4",
          name: "Happy Circle",
          imageSrc: "http://img.b2bpic.net/free-photo/little-girl-laughing-with-her-father_23-2147615921.jpg",
          imageAlt: "portrait adult son smiling",
        },
      ]}
      memberVariant="card"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Why celebrate today?",
          content: "To honor the infinite love and care she brings into our lives every single day.",
        },
        {
          id: "f2",
          title: "What is the best gift?",
          content: "Time, gratitude, and a celebration of her life journey.",
        },
        {
          id: "f3",
          title: "Can I leave a message?",
          content: "Yes, please reach out via the contact form on this page to share your thoughts.",
        },
      ]}
      title="Celebration Details"
      description="Answers to how we are making this day special for Maa."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      title="Send a Special Message"
      description="Have a memory or a sweet note for Amrita Pandey? Send it here and we'll make sure she gets it."
      imageSrc="http://img.b2bpic.net/free-photo/autumn-leaves-flat-lay-with-copy-space_23-2148198607.jpg"
      tag="Contact"
      imageAlt="soft abstract background pink"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/earth-tone-floral-wallpaper_53876-94646.jpg"
      logoText="Amrita Pandey | Mother's Day Tribute"
      columns={[
        {
          title: "Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Messages",
              href: "#contact",
            },
          ],
        },
      ]}
      imageAlt="minimal elegant floral branch"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
