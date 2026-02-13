import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Alert, AlertDescription } from '../../ui/alert';
import { Users } from 'lucide-react';

interface StepTeamNameProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export default function StepTeamName({ value, onChange, error }: StepTeamNameProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
          <Users className="w-6 h-6 text-orange-500" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Team Name</h3>
          <p className="text-sm text-muted-foreground">Choose a unique name for your squad</p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="teamName">Team Name *</Label>
        <Input
          id="teamName"
          placeholder="Enter your team name"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={error ? 'border-destructive' : ''}
        />
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
