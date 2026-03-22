import type { SVGProps } from 'react';
import Link from 'next/link';

const Logo = () => {
    return (
        <Link href="/" className="flex items-center gap-3">
            <div className="size-8 flex items-center justify-center bg-primary rounded text-white">
                <span className="material-symbols-outlined text-2xl">diamond</span>
            </div>
            <h1 className="text-white text-xl font-bold tracking-tight">Encore Enterprise</h1>
        </Link>
    )
}

export default Logo;
