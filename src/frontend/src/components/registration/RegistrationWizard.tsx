import { useState } from 'react';
import { useSubmitTeamRegistration } from '../../hooks/useQueries';
import StepTeamName from './steps/StepTeamName';
import StepPlayerUIDs from './steps/StepPlayerUIDs';
import StepBasicInfo from './steps/StepBasicInfo';
import StepPaymentMethod from './steps/StepPaymentMethod';
import StepPaymentScreenshot from './steps/StepPaymentScreenshot';
import RegistrationReview from './RegistrationReview';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription } from '../ui/alert';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { ExternalBlob } from '../../backend';

interface RegistrationWizardProps {
  onBack: () => void;
}

interface FormData {
  teamName: string;
  playerUIDs: string[];
  whatsappNumber: string;
  gmailId: string;
  paymentMethod: string;
  paymentScreenshot: File | null;
}

export default function RegistrationWizard({ onBack }: RegistrationWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [showReview, setShowReview] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    teamName: '',
    playerUIDs: ['', '', '', ''],
    whatsappNumber: '',
    gmailId: '',
    paymentMethod: 'PhonePe',
    paymentScreenshot: null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submitRegistration = useSubmitTeamRegistration();

  const totalSteps = 5;
  const progress = (currentStep / totalSteps) * 100;

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.teamName.trim()) {
          newErrors.teamName = 'Team name is required';
        }
        break;
      case 2:
        const validUIDs = formData.playerUIDs.filter(uid => uid.trim());
        if (validUIDs.length !== 4) {
          newErrors.playerUIDs = 'All 4 player UIDs are required';
        }
        break;
      case 3:
        if (!formData.whatsappNumber.trim()) {
          newErrors.whatsappNumber = 'WhatsApp number is required';
        }
        if (!formData.gmailId.trim()) {
          newErrors.gmailId = 'Gmail ID is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.gmailId)) {
          newErrors.gmailId = 'Invalid email format';
        }
        break;
      case 4:
        if (!formData.paymentMethod) {
          newErrors.paymentMethod = 'Payment method is required';
        }
        break;
      case 5:
        if (!formData.paymentScreenshot) {
          newErrors.paymentScreenshot = 'Payment screenshot is required';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep === totalSteps) {
        setShowReview(true);
      } else {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleBack = () => {
    if (showReview) {
      setShowReview(false);
    } else if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    } else {
      onBack();
    }
  };

  const handleSubmit = async () => {
    if (!formData.paymentScreenshot) return;

    try {
      const fileBuffer = await formData.paymentScreenshot.arrayBuffer();
      const uint8Array = new Uint8Array(fileBuffer);
      const blob = ExternalBlob.fromBytes(uint8Array);

      await submitRegistration.mutateAsync({
        teamName: formData.teamName,
        playerUIDs: formData.playerUIDs,
        whatsappNumber: formData.whatsappNumber,
        gmailId: formData.gmailId,
        paymentMethod: formData.paymentMethod,
        paymentScreenshot: blob,
      });
    } catch (error) {
      console.error('Submission error:', error);
    }
  };

  if (submitRegistration.isSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="border-2 border-green-500/50">
          <CardContent className="py-12 text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-full">
                <CheckCircle2 className="w-16 h-16 text-green-500" />
              </div>
            </div>
            <h2 className="text-3xl font-bold">Registration Successful!</h2>
            <p className="text-muted-foreground">
              Your team <span className="font-semibold text-foreground">{formData.teamName}</span> has been registered successfully.
            </p>
            <Button
              onClick={onBack}
              className="mt-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
            >
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showReview) {
    return (
      <div className="max-w-4xl mx-auto">
        <RegistrationReview
          formData={formData}
          onBack={handleBack}
          onSubmit={handleSubmit}
          isSubmitting={submitRegistration.isPending}
          error={submitRegistration.error?.message}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="text-2xl">Team Registration</CardTitle>
          <div className="space-y-2 mt-4">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Step {currentStep} of {totalSteps}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {currentStep === 1 && (
            <StepTeamName
              value={formData.teamName}
              onChange={(teamName) => setFormData({ ...formData, teamName })}
              error={errors.teamName}
            />
          )}

          {currentStep === 2 && (
            <StepPlayerUIDs
              values={formData.playerUIDs}
              onChange={(playerUIDs) => setFormData({ ...formData, playerUIDs })}
              error={errors.playerUIDs}
            />
          )}

          {currentStep === 3 && (
            <StepBasicInfo
              whatsappNumber={formData.whatsappNumber}
              gmailId={formData.gmailId}
              onChange={(field, value) => setFormData({ ...formData, [field]: value })}
              errors={errors}
            />
          )}

          {currentStep === 4 && (
            <StepPaymentMethod
              value={formData.paymentMethod}
              onChange={(paymentMethod) => setFormData({ ...formData, paymentMethod })}
              error={errors.paymentMethod}
            />
          )}

          {currentStep === 5 && (
            <StepPaymentScreenshot
              file={formData.paymentScreenshot}
              onChange={(paymentScreenshot) => setFormData({ ...formData, paymentScreenshot })}
              error={errors.paymentScreenshot}
            />
          )}

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex-1"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
            >
              {currentStep === totalSteps ? 'Review' : 'Next'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
