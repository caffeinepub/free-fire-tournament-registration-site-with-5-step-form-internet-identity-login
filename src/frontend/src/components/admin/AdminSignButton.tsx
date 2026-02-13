import { useState } from 'react';
import SecurityCodeDialog from './SecurityCodeDialog';
import { Button } from '../ui/button';
import { DollarSign } from 'lucide-react';

interface AdminSignButtonProps {
  onSecuritySuccess?: () => void;
}

export default function AdminSignButton({ onSecuritySuccess }: AdminSignButtonProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSuccess = () => {
    setDialogOpen(false);
    onSecuritySuccess?.();
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setDialogOpen(true)}
        className="gap-2 border-orange-500/50 hover:bg-orange-500/10 hover:border-orange-500"
      >
        <DollarSign className="w-4 h-4 text-orange-500" />
        <span>$sign</span>
      </Button>
      
      <SecurityCodeDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSuccess={handleSuccess}
      />
    </>
  );
}
