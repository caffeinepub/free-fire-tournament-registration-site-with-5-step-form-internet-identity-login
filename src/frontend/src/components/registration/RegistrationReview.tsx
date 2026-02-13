import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Alert, AlertDescription } from '../ui/alert';
import { Badge } from '../ui/badge';
import { ArrowLeft, Send, Loader2, Users, Phone, Mail, CreditCard, Image as ImageIcon } from 'lucide-react';

interface FormData {
  teamName: string;
  playerUIDs: string[];
  whatsappNumber: string;
  gmailId: string;
  paymentMethod: string;
  paymentScreenshot: File | null;
}

interface RegistrationReviewProps {
  formData: FormData;
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  error?: string;
}

export default function RegistrationReview({ formData, onBack, onSubmit, isSubmitting, error }: RegistrationReviewProps) {
  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="text-2xl">Review Your Registration</CardTitle>
        <p className="text-muted-foreground">Please verify all information before submitting</p>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-orange-500" />
              <h3 className="font-semibold">Team Name</h3>
            </div>
            <p className="text-lg font-medium">{formData.teamName}</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-5 h-5 text-orange-500" />
              <h3 className="font-semibold">Player UIDs</h3>
            </div>
            <div className="space-y-2">
              {formData.playerUIDs.map((uid, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Badge variant="outline">Player {index + 1}</Badge>
                  <span className="font-mono text-sm">{uid}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-5 h-5 text-orange-500" />
                <h3 className="font-semibold">WhatsApp</h3>
              </div>
              <p>{formData.whatsappNumber}</p>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-5 h-5 text-orange-500" />
                <h3 className="font-semibold">Gmail ID</h3>
              </div>
              <p className="break-all">{formData.gmailId}</p>
            </div>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-5 h-5 text-orange-500" />
              <h3 className="font-semibold">Payment Method</h3>
            </div>
            <Badge variant="secondary">{formData.paymentMethod}</Badge>
          </div>

          {formData.paymentScreenshot && (
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <ImageIcon className="w-5 h-5 text-orange-500" />
                <h3 className="font-semibold">Payment Screenshot</h3>
              </div>
              <img
                src={URL.createObjectURL(formData.paymentScreenshot)}
                alt="Payment screenshot"
                className="max-h-48 rounded-lg"
              />
            </div>
          )}
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={onBack}
            disabled={isSubmitting}
            className="flex-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={onSubmit}
            disabled={isSubmitting}
            className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Submit Registration
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
