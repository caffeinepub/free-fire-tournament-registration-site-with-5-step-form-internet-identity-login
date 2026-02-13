import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Alert, AlertDescription } from '../../ui/alert';
import { Users } from 'lucide-react';

interface StepPlayerUIDsProps {
  values: string[];
  onChange: (values: string[]) => void;
  error?: string;
}

export default function StepPlayerUIDs({ values, onChange, error }: StepPlayerUIDsProps) {
  const handleChange = (index: number, value: string) => {
    const newValues = [...values];
    newValues[index] = value;
    onChange(newValues);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
          <Users className="w-6 h-6 text-orange-500" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Player UIDs</h3>
          <p className="text-sm text-muted-foreground">Enter UIDs for all 4 players</p>
        </div>
      </div>

      <div className="space-y-3">
        {values.map((value, index) => (
          <div key={index} className="space-y-2">
            <Label htmlFor={`uid-${index}`}>Player {index + 1} UID *</Label>
            <Input
              id={`uid-${index}`}
              placeholder={`Enter Player ${index + 1} UID`}
              value={value}
              onChange={(e) => handleChange(index, e.target.value)}
              className={error ? 'border-destructive' : ''}
            />
          </div>
        ))}
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
