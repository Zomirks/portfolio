import { formations, type Formation } from '@/config/formations';
import { IconArrowUpRight } from '@tabler/icons-react';
import Reveal from '@components/ui/reveal';

export default function Formations() {
    const sorted = [...formations].sort((a, b) => {
        if (b.startYear !== a.startYear) return b.startYear - a.startYear;
        return (b.endYear ?? b.startYear) - (a.endYear ?? a.startYear);
    });

    return (
        <section
            id="formations"
            className="frame-container container mx-auto py-24 px-4 md:px-0 scroll-mt-20"
        >
            <div className="panel-header">
                <div className="notch-title">
                    <h2>Formations</h2>
                </div>
                <div className="notch-roof" />
            </div>

            <div className="inner-panel">
                <div className="panel-content">
                    <ul className="divide-y divide-line">
                        {sorted.map((formation: Formation, i) => {
                            const Wrapper = formation.link ? 'a' : 'div';
                            const wrapperProps = formation.link
                                ? {
                                      href: formation.link,
                                      target: '_blank',
                                      rel: 'noopener noreferrer',
                                  }
                                : {};

                            return (
                                <Reveal
                                    as="li"
                                    key={`${formation.school}-${formation.name}`}
                                    delay={i * 0.08}
                                >
                                    <Wrapper
                                        {...wrapperProps}
                                        className="group grid grid-cols-1 md:grid-cols-[10rem_1fr] gap-3 md:gap-12 py-8 transition-colors"
                                    >
                                        <div className="font-fraunces italic text-2xl md:text-3xl text-foreground-muted group-hover:text-foreground transition-colors duration-300 tabular-nums">
                                            {formation.endYear
                                                ? `${formation.startYear}-${formation.endYear}`
                                                : formation.startYear}
                                        </div>
                                        <div className="space-y-1.5">
                                            <div className="leading-snug flex items-start gap-3">
                                                <h3 className="font-inter text-xl md:text-2xl text-foreground">
                                                    {formation.name}
                                                </h3>
                                                {formation.link && (
                                                    <IconArrowUpRight className="mt-1 size-5 shrink-0 -translate-x-2 translate-y-1 opacity-60 transition-[opacity,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0 group-hover:opacity-100" />
                                                )}
                                            </div>
                                            <p className="text-foreground-muted">
                                                {formation.school}
                                                {formation.location && <>, {formation.location}</>}
                                            </p>
                                            {formation.description && (
                                                <p className="text-foreground-muted pt-1 leading-relaxed">
                                                    {formation.description}
                                                </p>
                                            )}
                                        </div>
                                    </Wrapper>
                                </Reveal>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
}
