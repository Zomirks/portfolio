import Hero from '@/components/shared/Hero';
import About from '@/components/shared/About';
import Formations from '@/components/shared/Formations';
import Experiences from '@/components/shared/Experiences';
import BackToTop from '@/components/ui/back-to-top';

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Experiences />
            <Formations />
            <BackToTop />
        </>
    );
}
