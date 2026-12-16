import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

// ICONS
import { AtSignIcon } from '@components/ui/at-sign';
import { AnimatedIconLink } from '@components/ui/animated-icon-link';

export default function SocialsList({ className }: { className?: string }) {
    return (
        <div className={cn('flex', className)}>
            <AnimatedIconLink
                icon={AtSignIcon}
                href={`mailto:${siteConfig.email.user}@${siteConfig.email.domain}`}
                aria-label="Envoyer un mail"
                className="p-3"
            />
            {siteConfig.socials
                .filter((social) => social.href)
                .map((social) => {
                    return (
                        <AnimatedIconLink
                            icon={social.icon}
                            href={social.href}
                            key={social.label}
                            aria-label={`Lien vers ${social.label}`}
                            className="p-3"
                            target="_blank"
                            rel="noopener noreferrer"
                        />
                    );
                })}
        </div>
    );
}
