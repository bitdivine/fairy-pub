import { useGetGreeting } from '../hooks/useQueries';
import { Sparkles } from 'lucide-react';

export function HomePage() {
    const { data: greeting, isLoading } = useGetGreeting('en');

    return (
        <div className="min-h-screen flex flex-col bg-fairy-bg relative overflow-hidden">
            {/* Dark ominous element at the top */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-ominous-dark via-ominous-mid to-transparent z-0 opacity-90" />
            
            {/* Shadowy cloud effect */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-transparent via-ominous-cloud to-transparent opacity-70 z-0" />

            {/* Main content */}
            <main className="flex-1 flex items-center justify-center px-4 py-12 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Fairy illustration */}
                    <div className="mb-8 flex justify-center">
                        <div className="relative">
                            <img
                                src="/assets/generated/sugar-plum-fairy-transparent.dim_200x200.png"
                                alt="Sugar Plum Fairy"
                                className="w-48 h-48 drop-shadow-fairy"
                            />
                            <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-fairy-sparkle" />
                            <Sparkles className="absolute -bottom-2 -left-2 w-6 h-6 text-fairy-sparkle-alt" />
                        </div>
                    </div>

                    {/* Greeting text */}
                    <div className="space-y-6">
                        {isLoading ? (
                            <div className="h-24 flex items-center justify-center">
                                <div className="rounded-full h-12 w-12 border-4 border-fairy-sparkle border-t-transparent" />
                            </div>
                        ) : (
                            <>
                                <h1 className="text-5xl md:text-7xl font-fairy text-fairy-text drop-shadow-glow leading-tight">
                                    {greeting}
                                </h1>
                                <div className="flex justify-center gap-2">
                                    <Sparkles className="w-6 h-6 text-fairy-sparkle" />
                                    <Sparkles className="w-5 h-5 text-fairy-sparkle-alt" />
                                    <Sparkles className="w-6 h-6 text-fairy-sparkle" />
                                </div>
                            </>
                        )}
                    </div>

                    {/* Decorative elements */}
                    <div className="mt-12 flex justify-center gap-8">
                        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-fairy-sparkle to-transparent rounded-full" />
                        <div className="w-2 h-2 rounded-full bg-fairy-sparkle" />
                        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-fairy-sparkle to-transparent rounded-full" />
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="py-6 text-center text-fairy-text-muted relative z-10">
                <p className="text-sm flex items-center justify-center gap-2">
                    © 2025. Built with{' '}
                    <span className="inline-block text-fairy-love">♥</span> using{' '}
                    <a
                        href="https://caffeine.ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-fairy-text transition-colors"
                    >
                        caffeine.ai
                    </a>
                </p>
            </footer>
        </div>
    );
}

