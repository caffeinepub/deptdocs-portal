import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { useGetCallerUserProfile } from "./useDocuments";

export function useAuth() {
  const { login, clear, identity, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();
  const {
    data: profile,
    isLoading: profileLoading,
    isFetched: profileFetched,
  } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;
  const isLoginSuccess = loginStatus === "success";

  const showProfileSetup =
    isLoginSuccess && !profileLoading && profileFetched && profile === null;

  const logout = useCallback(async () => {
    await clear();
    queryClient.clear();
  }, [clear, queryClient]);

  return {
    identity,
    isAuthenticated,
    isLoginSuccess,
    loginStatus,
    profile,
    profileLoading,
    profileFetched,
    showProfileSetup,
    login,
    logout,
  };
}
