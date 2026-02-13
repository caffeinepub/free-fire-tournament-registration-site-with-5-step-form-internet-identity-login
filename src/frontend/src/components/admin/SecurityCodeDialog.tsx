import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Alert, AlertDescription } from '../ui/alert';
import { DollarSign, Loader2 } from 'lucide-react';

interface SecurityCodeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

const CORRECT_SECURITY_CODE = '000079';

export default function SecurityCodeDialog({ open, onOpenChange, onSuccess }: SecurityCodeDialogProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Reset state when dialog closes
  useEffect(() => {
    if (!open) {
      setCode('');
      setError('');
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!code.trim()) {
      setError('Please enter security code');
      return;
    }

    setIsVerifying(true);

    // Simulate verification delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));

    if (code.trim() === CORRECT_SECURITY_CODE) {
      // Success
      setCode('');
      setIsVerifying(false);
      onSuccess();
    } else {
      // Failure
      setError('Access denied: Invalid security code');
      setIsVerifying(false);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setCode('');
      setError('');
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
              <DollarSign className="w-8 h-8 text-orange-500" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">Security Access</DialogTitle>
          <DialogDescription className="text-center">
            Enter the security code to view registration details
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="code">Security Code</Label>
            <Input
              id="code"
              type="password"
              placeholder="Enter security code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={isVerifying}
              autoFocus
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => handleOpenChange(false)}
              disabled={isVerifying}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
              disabled={isVerifying}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
