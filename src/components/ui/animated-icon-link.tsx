'use client';

import { useReducedMotion } from 'motion/react';
import {
    useRef,
    type ComponentProps,
    type ForwardRefExoticComponent,
    type RefAttributes,
} from 'react';

export type AnimatedIconHandle = {
    startAnimation: () => void;
    stopAnimation: () => void;
};

type AnimatedIcon = ForwardRefExoticComponent<
    { size?: number } & RefAttributes<AnimatedIconHandle>
>;

type Props = Omit<ComponentProps<'a'>, 'onMouseEnter' | 'onMouseLeave' | 'onFocus' | 'onBlur'> & {
    icon: AnimatedIcon;
    iconSize?: number;
};

export function AnimatedIconLink({ icon: Icon, iconSize = 24, children, ...props }: Props) {
    const iconRef = useRef<AnimatedIconHandle>(null);
    const reduce = useReducedMotion();
    const start = () => {
        if (!reduce) iconRef.current?.startAnimation();
    };
    const stop = () => iconRef.current?.stopAnimation();

    return (
        <a
            {...props}
            onMouseEnter={start}
            onMouseLeave={stop}
            onFocus={(e) => e.currentTarget.matches(':focus-visible') && start()}
            onBlur={stop}
        >
            <Icon ref={iconRef} size={iconSize} />
            {children}
        </a>
    );
}
