import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';

export const metadata: Metadata = {
  title: 'UNR Area 6 — Campus Management',
  description:
    'Sistem Informasi Manajemen Kampus Universitas Nusantara Raya Area 6. Kelola fasilitas, aset, reservasi, helpdesk, parkir, dan kantin dalam satu platform terpadu.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="h-full">
      <body className="h-full antialiased">
        <AppProvider>
          <div className="flex h-full">
            {/* Fixed Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div
              className="flex flex-col flex-1 min-h-full overflow-x-hidden"
              style={{ marginLeft: '220px' }}
            >
              <TopBar />
              <main
                className="flex-1 overflow-y-auto p-6"
                style={{ background: '#f8f9fc' }}
              >
                {children}
              </main>
            </div>
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
