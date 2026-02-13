import { useRef } from 'react';
import { Label } from '../../ui/label';
import { Button } from '../../ui/button';
import { Alert, AlertDescription } from '../../ui/alert';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface StepPaymentScreenshotProps {
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}

export default function StepPaymentScreenshot({ file, onChange, error }: StepPaymentScreenshotProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
      if (!validTypes.includes(selectedFile.type)) {
        onChange(null);
        return;
      }
      onChange(selectedFile);
    }
  };

  const handleRemove = () => {
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
          <ImageIcon className="w-6 h-6 text-orange-500" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Payment Screenshot</h3>
          <p className="text-sm text-muted-foreground">Upload proof of payment</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Upload Screenshot *</Label>
          <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-orange-500 transition-colors">
            {!file ? (
              <div className="space-y-3">
                <div className="flex justify-center">
                  <Upload className="w-12 h-12 text-muted-foreground" />
                </div>
                <div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Choose File
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    PNG, JPG or JPEG (Max 10MB)
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative inline-block">
                  <img
                    src={URL.createObjectURL(file)}
                    alt="Payment screenshot preview"
                    className="max-h-64 rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={handleRemove}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">{file.name}</p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
