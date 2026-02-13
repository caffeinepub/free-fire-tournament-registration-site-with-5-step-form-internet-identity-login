import { useState, useEffect } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useGetCallerUserProfile';
import AppLayout from './components/layout/AppLayout';
import LoginButton from './components/auth/LoginButton';
import ProfileSetupDialog from './components/auth/ProfileSetupDialog';
import RegistrationWizard from './components/registration/RegistrationWizard';
import RegistrationDetailsView from './components/details/RegistrationDetailsView';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Flame } from 'lucide-react';

type ViewMode = 'landing' | 'registration' | 'details';

const SECURITY_ACCESS_KEY = 'security_access_granted';

export default function App() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [viewMode, setViewMode] = useState<ViewMode>('landing');
  const [securityAccessGranted, setSecurityAccessGranted] = useState(false);

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  // Check session storage on mount
  useEffect(() => {
    const hasAccess = sessionStorage.getItem(SECURITY_ACCESS_KEY) === 'true';
    setSecurityAccessGranted(hasAccess);
  }, []);

  const handleSecuritySuccess = () => {
    sessionStorage.setItem(SECURITY_ACCESS_KEY, 'true');
    setSecurityAccessGranted(true);
    setViewMode('details');
  };

  const handleBackToHome = () => {
    setViewMode('landing');
  };

  // Details view (security code protected)
  if (viewMode === 'details' && securityAccessGranted) {
    return (
      <AppLayout onSecuritySuccess={handleSecuritySuccess} onBackToHome={handleBackToHome}>
        <RegistrationDetailsView />
      </AppLayout>
    );
  }

  // Registration view
  if (viewMode === 'registration' && isAuthenticated && userProfile) {
    return (
      <AppLayout onSecuritySuccess={handleSecuritySuccess}>
        <RegistrationWizard onBack={() => setViewMode('landing')} />
      </AppLayout>
    );
  }

  // Landing page
  return (
    <AppLayout onSecuritySuccess={handleSecuritySuccess}>
      <ProfileSetupDialog open={showProfileSetup} />
      
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
        <Card className="w-full max-w-2xl border-2 shadow-2xl">
          <CardHeader className="text-center space-y-4 pb-8">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-full blur-xl opacity-50 animate-pulse" />
                <Flame className="relative w-20 h-20 text-orange-500" strokeWidth={2} />
              </div>
            </div>
            <CardTitle className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 bg-clip-text text-transparent">
              Free Fire Tournament
            </CardTitle>
            <CardDescription className="text-lg md:text-xl text-muted-foreground">
              Register your squad and compete for glory
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6 pb-8">
            {!isAuthenticated ? (
              <div className="space-y-4 text-center">
                <p className="text-muted-foreground">
                  Sign in with Internet Identity to register your team
                </p>
                <div className="flex justify-center">
                  <LoginButton />
                </div>
              </div>
            ) : profileLoading ? (
              <div className="text-center py-8">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-orange-500 border-r-transparent" />
                <p className="mt-4 text-muted-foreground">Loading profile...</p>
              </div>
            ) : userProfile ? (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-lg">
                    Welcome back, <span className="font-bold text-orange-500">{userProfile.name}</span>!
                  </p>
                  <p className="text-muted-foreground">Ready to register your team?</p>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 rounded-lg border bg-card">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      <h3 className="font-semibold">Team Registration</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">5-step process to register your squad</p>
                  </div>
                  
                  <div className="p-4 rounded-lg border bg-card">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      <h3 className="font-semibold">Quick & Easy</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">Complete registration in minutes</p>
                  </div>
                </div>

                <button
                  onClick={() => setViewMode('registration')}
                  className="w-full py-4 px-6 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                >
                  Start Registration
                </button>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
