"use client";

import { LuShieldCheck } from "react-icons/lu";
import { getSiteContent } from "@/content/site-content";
import { useLocale } from "@/components/locale-provider";
import { useSiteSettingContent } from "@/hooks/use-site-settings";
import { Navbar } from "@/components/sections/navbar";
import { PageHero } from "@/components/ui/page-hero";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Footer } from "@/components/sections/footer";

export default function PrivacyPolicyPage() {
  const { locale } = useLocale();
  const staticContent = getSiteContent(locale);
  const content = useSiteSettingContent(staticContent, locale);
  const privacy = content.privacy;

  return (
    <>
      <Navbar content={content.nav} />
      <main className="flex-1">
        <PageHero icon={LuShieldCheck} heading={privacy.heading} subheading={privacy.subheading} />

        <section className="bg-paper px-6 py-16 sm:py-20 md:px-10 lg:px-16">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-medium text-slate">{privacy.lastUpdated}</p>

            <div className="mt-6 space-y-5">
              {privacy.intro.map((paragraph, index) => (
                <ScrollReveal key={index} delay={index * 0.05}>
                  <p className="leading-relaxed text-ink/75 sm:text-lg">{paragraph}</p>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-12 space-y-10">
              {privacy.sections.map((section, index) => (
                <ScrollReveal key={section.title} delay={Math.min(index, 3) * 0.05}>
                  <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-3">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex} className="leading-relaxed text-ink/75">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer content={content.footer} nav={content.nav} />
    </>
  );
}
