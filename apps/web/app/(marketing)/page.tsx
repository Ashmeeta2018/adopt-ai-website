import { SiteFooter, SiteNav } from '@adopt-ai/ui-web';

import { Approach } from '@/components/home/Approach';
import { Cta } from '@/components/home/Cta';
import { Faq } from '@/components/home/Faq';
import { HeroCinematic } from '@/components/home/HeroCinematic';
import { ServicesBento } from '@/components/home/ServicesBento';
import { SocialProofStrip } from '@/components/home/SocialProofStrip';

export default function HomePage() {
  return (
    <main className="bg-void text-cream relative">
      <div className="grid-bg-dark absolute inset-0 opacity-50" aria-hidden />
      <SiteNav dark current="home" sticky={false} />
      <HeroCinematic />
      <SocialProofStrip />
      <ServicesBento />
      <Approach />
      <Faq />
      <Cta />
      <SiteFooter dark />
    </main>
  );
}
