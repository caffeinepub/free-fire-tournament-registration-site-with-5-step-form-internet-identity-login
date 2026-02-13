import { ReactNode } from 'react';
import AdminSignButton from '../admin/AdminSignButton';
import { SiX, SiFacebook, SiInstagram } from 'react-icons/si';
import { Heart } from 'lucide-react';

interface AppLayoutProps {
  children: ReactNode;
  onSecuritySuccess?: () => void;
  onBackToHome?: () => void;
}

export default function AppLayout({ children, onSecuritySuccess, onBackToHome }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-orange-500/5">
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AdminSignButton onSecuritySuccess={onSecuritySuccess} />
          </div>
          
          <button
            onClick={onBackToHome}
            className="text-xl md:text-2xl font-black tracking-tight bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent hover:from-orange-600 hover:to-red-700 transition-all"
          >
            Free Fire Tournament
          </button>
          
          <div className="w-24" />
        </div>
      </header>

      <main className="flex-1 container mx-auto py-8">
        {children}
      </main>

      <footer className="border-t bg-background/80 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="font-bold text-lg mb-3 bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                Free Fire Tournament
              </h3>
              <p className="text-sm text-muted-foreground">
                Register your squad and compete in the ultimate Free Fire tournament experience.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Tournament Rules</li>
                <li>Prize Pool</li>
                <li>Schedule</li>
                <li>Contact Support</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-3">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-orange-500 transition-colors">
                  <SiFacebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-orange-500 transition-colors">
                  <SiX className="w-5 h-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-orange-500 transition-colors">
                  <SiInstagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p className="flex items-center justify-center gap-1 flex-wrap">
              © {new Date().getFullYear()} Free Fire Tournament. Built with{' '}
              <Heart className="w-4 h-4 text-red-500 fill-red-500 inline" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 hover:text-orange-600 font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
