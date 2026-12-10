import { LoanProvider } from '@/components/providers/LoanContext';
import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { Offers } from '@/components/sections/Offers';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { ApplicationForm } from '@/components/sections/ApplicationForm';
import { Faq } from '@/components/sections/Faq';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <LoanProvider>
      <div className="flex flex-col min-h-screen overflow-x-hidden w-full">
        <Header />
        <main className="flex-grow">
          <Hero />
          <TrustBar />
          <Offers />
          <HowItWorks />
          <ApplicationForm />
          <Faq />
        </main>
        <Footer />
      </div>
    </LoanProvider>
  );
}
