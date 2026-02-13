import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Alert, AlertDescription } from '../../ui/alert';
import { Phone, Mail } from 'lucide-react';

interface StepBasicInfoProps {
  whatsappNumber: string;
  gmailId: string;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}

export default function StepBasicInfo({ whatsappNumber, gmailId, onChange, errors }: StepBasicInfoProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
          <Phone className="w-6 h-6 text-orange-500" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Contact Information</h3>
          <p className="text-sm text-muted-foreground">How can we reach you?</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="whatsapp">WhatsApp Number *</Label>
          <Input
            id="whatsapp"
            type="tel"
            placeholder="Enter WhatsApp number"
            value={whatsappNumber}
            onChange={(e) => onChange('whatsappNumber', e.target.value)}
            className={errors.whatsappNumber ? 'border-destructive' : ''}
          />
          {errors.whatsappNumber && (
            <Alert variant="destructive">
              <AlertDescription>{errors.whatsappNumber}</AlertDescription>
            </Alert>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="gmail">Gmail ID *</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="gmail"
              type="email"
              placeholder="your.email@gmail.com"
              value={gmailId}
              onChange={(e) => onChange('gmailId', e.target.value)}
              className={`pl-10 ${errors.gmailId ? 'border-destructive' : ''}`}
            />
          </div>
          {errors.gmailId && (
            <Alert variant="destructive">
              <AlertDescription>{errors.gmailId}</AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    </div>
  );
}
