import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useSubmitWaitlistEntry } from '../../hooks/useSubmitWaitlistEntry';
import { validateName, validateEmail } from '../../lib/validation';

export function WaitlistForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const mutation = useSubmitWaitlistEntry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset errors
    setNameError('');
    setEmailError('');
    
    // Validate
    const nameValidation = validateName(name);
    const emailValidation = validateEmail(email);
    
    if (!nameValidation.isValid) {
      setNameError(nameValidation.error || '');
      return;
    }
    
    if (!emailValidation.isValid) {
      setEmailError(emailValidation.error || '');
      return;
    }
    
    // Submit
    try {
      await mutation.mutateAsync({ name: name.trim(), email: email.trim() });
      setIsSuccess(true);
      setName('');
      setEmail('');
    } catch (error) {
      // Error is handled by mutation.error
    }
  };

  if (isSuccess) {
    return (
      <div className="glass-panel rounded-2xl p-8 max-w-md mx-auto">
        <Alert className="border-primary/30 bg-primary/10">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          <AlertDescription className="text-foreground ml-2">
            <strong className="font-semibold">Success!</strong> You've been added to the early access waitlist. We'll notify you when Operix AI launches.
          </AlertDescription>
        </Alert>
        <Button
          onClick={() => setIsSuccess(false)}
          variant="outline"
          className="w-full mt-4"
        >
          Submit Another Entry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-8 max-w-md mx-auto">
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-foreground font-medium">
            Full Name
          </Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setNameError('');
            }}
            placeholder="Enter your full name"
            className="bg-background/50 border-input focus:border-primary focus:ring-primary"
            disabled={mutation.isPending}
          />
          {nameError && (
            <p className="text-sm text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              {nameError}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground font-medium">
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError('');
            }}
            placeholder="you@company.com"
            className="bg-background/50 border-input focus:border-primary focus:ring-primary"
            disabled={mutation.isPending}
          />
          {emailError && (
            <p className="text-sm text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              {emailError}
            </p>
          )}
        </div>

        {mutation.isError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="ml-2">
              {mutation.error?.message || 'An error occurred. Please try again.'}
            </AlertDescription>
          </Alert>
        )}

        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold neon-glow"
          size="lg"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            'Request Early Access'
          )}
        </Button>
      </div>
    </form>
  );
}
