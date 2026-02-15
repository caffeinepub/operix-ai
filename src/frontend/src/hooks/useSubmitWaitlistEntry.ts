import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { WaitlistEntryError } from '../backend';

interface SubmitWaitlistParams {
  name: string;
  email: string;
}

export function useSubmitWaitlistEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, email }: SubmitWaitlistParams) => {
      if (!actor) {
        throw new Error('Backend actor not initialized');
      }

      const result = await actor.submitWaitlistEntry(name, email);
      
      if (result.__kind__ === 'error') {
        if (result.error === WaitlistEntryError.duplicateEmail) {
          throw new Error('This email is already registered for early access');
        }
        throw new Error('Failed to submit. Please try again');
      }
      
      return result.success;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['waitlist'] });
    }
  });
}
