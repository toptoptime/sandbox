import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Interview AI - Sessions',
  description: 'Interview sandbox application',
};

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center px-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl" role="img" aria-label="logo">
            🦥
          </span>
          <span className="text-xl font-bold tracking-tight text-gray-900">
            SlothQL
          </span>
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
            painfully fast
          </span>
        </div>
      </div>
    </header>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
