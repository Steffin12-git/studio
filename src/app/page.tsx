import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Hero from '@/components/landing/Hero';
import AtAGlance from '@/components/landing/AtAGlance';
import TechStrip from '@/components/landing/TechStrip';
import Strengths from '@/components/landing/Strengths';
import AiWorkflow from '@/components/landing/AiWorkflow';
import Experience from '@/components/landing/Experience';
import Projects from '@/components/landing/Projects';
import Skills from '@/components/landing/Skills';
import Education from '@/components/landing/Education';
import Contact from '@/components/landing/Contact';
import { certificationsData, socialLinks, strengths } from '@/lib/data';
import { siteDescription, siteTitle, siteUrl } from '@/lib/site';

// Tells Google who this page is about. It must match the text on the page.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${siteUrl}/#profilepage`,
  url: siteUrl,
  name: siteTitle,
  inLanguage: 'en',
  mainEntity: {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Steffin Thomas',
    url: siteUrl,
    description: siteDescription,
    jobTitle: 'Data Engineer',
    worksFor: { '@type': 'Organization', name: 'eComSuite' },
    address: { '@type': 'PostalAddress', addressRegion: 'Kerala', addressCountry: 'IN' },
    alumniOf: ['MACFAST College', 'Catholicate College', 'MG University'].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: certificationsData[0].title,
      url: certificationsData[0].link,
    },
    knowsAbout: [...new Set(strengths.flatMap((item) => item.keywords))],
    sameAs: socialLinks.map((link) => link.url),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main>
        <Hero />
        <AtAGlance />
        <Strengths />
        <Experience />
        <TechStrip />
        <Skills />
        <AiWorkflow />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
