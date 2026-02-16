import MCILogo from './assets/MCI-logo.png'; // adjust path if needed
import type { ImgHTMLAttributes } from 'react';

function AppLogoIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
    return <img src={MCILogo} alt="MCI Logo" {...props} />;
}

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square w-8 h-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <AppLogoIcon className="w-5 h-5" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    MCI Starter Kit
                </span>
            </div>
        </>
    );
}