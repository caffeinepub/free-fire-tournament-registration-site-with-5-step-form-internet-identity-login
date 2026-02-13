import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { TeamRegistration, UserProfile } from '../backend';
import { ExternalBlob } from '../backend';

export function useGetAllRegistrations() {
  const { actor, isFetching } = useActor();

  return useQuery<TeamRegistration[]>({
    queryKey: ['allRegistrations'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.getAllRegistrations();
      } catch (error: any) {
        if (error.message?.includes('Unauthorized')) {
          throw new Error('Access denied: Admin privileges required');
        }
        throw error;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllRegistrationsWithSecurityCode(securityCode: string) {
  const { actor, isFetching } = useActor();

  return useQuery<TeamRegistration[]>({
    queryKey: ['registrationsWithSecurityCode', securityCode],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.getAllRegistrationsWithSecurityCode(securityCode);
      } catch (error: any) {
        if (error.message?.includes('Unauthorized') || error.message?.includes('Invalid')) {
          throw new Error('Access denied: Invalid security code');
        }
        throw error;
      }
    },
    enabled: !!actor && !isFetching && !!securityCode,
  });
}

export function useSubmitTeamRegistration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      teamName: string;
      playerUIDs: string[];
      whatsappNumber: string;
      gmailId: string;
      paymentMethod: string;
      paymentScreenshot: ExternalBlob;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitTeamRegistration(
        data.teamName,
        data.playerUIDs,
        data.whatsappNumber,
        data.gmailId,
        data.paymentMethod,
        data.paymentScreenshot
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allRegistrations'] });
      queryClient.invalidateQueries({ queryKey: ['registrationsWithSecurityCode'] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return await actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    retry: false,
  });
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useAuthenticateAdmin() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (token: string) => {
      if (!actor) throw new Error('Actor not available');
      try {
        await actor.authenticateAdmin(token);
      } catch (error: any) {
        // Parse backend error messages
        if (error.message?.includes('Unauthorized') || error.message?.includes('Invalid')) {
          throw new Error('Access denied: Invalid admin token');
        }
        throw new Error('Authentication failed. Please try again.');
      }
    },
    onSuccess: () => {
      // Invalidate admin-related queries to refresh permissions
      queryClient.invalidateQueries({ queryKey: ['isCallerAdmin'] });
      queryClient.invalidateQueries({ queryKey: ['allRegistrations'] });
    },
  });
}
