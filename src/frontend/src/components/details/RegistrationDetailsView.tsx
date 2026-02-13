import { useGetAllRegistrationsWithSecurityCode } from '../../hooks/useQueries';
import RegistrationTable from '../admin/RegistrationTable';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';
import { FileText, Users, Loader2 } from 'lucide-react';

const SECURITY_CODE = '000079';

export default function RegistrationDetailsView() {
  const { data: registrations, isLoading, error } = useGetAllRegistrationsWithSecurityCode(SECURITY_CODE);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-orange-500 mx-auto" />
          <p className="text-muted-foreground">Loading registration details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-8">
        <Alert variant="destructive">
          <AlertDescription>
            {error instanceof Error ? error.message : 'Failed to load registration details'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <FileText className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <CardTitle className="text-2xl">Registration Details</CardTitle>
              <CardDescription>View all tournament registrations</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="w-5 h-5" />
            <span className="font-semibold">{registrations?.length || 0}</span>
            <span>team{registrations?.length !== 1 ? 's' : ''} registered</span>
          </div>
        </CardContent>
      </Card>

      <RegistrationTable registrations={registrations || []} />
    </div>
  );
}
