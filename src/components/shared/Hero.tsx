import { siteConfig } from '@/config/site';
import { IconChevronsDown } from '@tabler/icons-react';
import { DotField } from '@components/ui/dot-field';
import SocialsList from './SocialsList';
import { AnimatedIconLink } from '@components/ui/animated-icon-link';
import { DownloadIcon } from '@components/ui/download';

export default function Hero() {
    return (
        <section
            id="top"
            className="relative min-h-dvh flex items-center justify-center overflow-hidden"
        >
            <div className="relative flex flex-col w-full h-full min-h-dvh px-6 py-8">
                <div className="relative flex flex-col flex-1 items-center justify-center space-x-6 w-full">
                    <div className="text-center">
                        <h1 className="mb-6">
                            <span className="block text-2xl sm:text-3xl md:text-4xl">
                                Cyril <strong className="uppercase">Fischer</strong>
                            </span>{' '}
                            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight tracking-tight font-extrabold">
                                {siteConfig.job}
                            </span>
                        </h1>

                        <p className="mx-auto max-w-2xl text-lg sm:text-xl text-foreground">
                            {siteConfig.description}
                        </p>

                        <AnimatedIconLink
                            icon={DownloadIcon}
                            href={siteConfig.cv.href}
                            iconSize={20}
                            target="_blank"
                            download
                            rel="noopener noreferrer"
                            className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-line-strong hover:bg-foreground hover:text-background transition-colors"
                        >
                            {siteConfig.cv.label}
                        </AnimatedIconLink>

                        <SocialsList className="items-center justify-center space-x-6 mt-8" />
                    </div>
                </div>
                <div className="flex flex-col items-center font-fraunces text-foreground-muted">
                    <div className="font-light mb-2 uppercase">Scroll</div>
                    <IconChevronsDown className="animate-bounce" />
                </div>

                <DotField className="opacity-50" />
            </div>
        </section>
    );
}
