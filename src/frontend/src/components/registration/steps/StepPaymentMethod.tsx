import { Label } from '../../ui/label';
import { RadioGroup, RadioGroupItem } from '../../ui/radio-group';
import { Alert, AlertDescription } from '../../ui/alert';
import { CreditCard } from 'lucide-react';

interface StepPaymentMethodProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export default function StepPaymentMethod({ value, onChange, error }: StepPaymentMethodProps) {
  const paymentMethods = ['Paytm', 'GPay', 'PhonePe'];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
          <CreditCard className="w-6 h-6 text-orange-500" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Payment Method</h3>
          <p className="text-sm text-muted-foreground">Select your payment method and scan the QR code</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-3">
          <Label>Select Payment Method *</Label>
          <RadioGroup value={value} onValueChange={onChange}>
            {paymentMethods.map((method) => (
              <div key={method} className="flex items-center space-x-2">
                <RadioGroupItem value={method} id={method} />
                <Label htmlFor={method} className="cursor-pointer font-normal">
                  {method}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="font-semibold mb-3 text-center">Scan QR Code to Pay</h4>
          <div className="flex justify-center">
            <img
              src="/assets/AccountQRCodeUnion Bank Of India - 6050_DARK_THEME.png"
              alt="Payment QR Code"
              className="max-w-full h-auto rounded-lg shadow-lg"
              style={{ maxHeight: '400px' }}
            />
          </div>
          <p className="text-sm text-muted-foreground text-center mt-3">
            Scan this QR code with your selected payment app
          </p>
        </div>
      </div>
    </div>
  );
}
