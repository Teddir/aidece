// composables/useAuth.ts
export const useAuth = () => {
  // Cookie will exist on server + client
  const authToken = useCookie<string | null>('authToken', {
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/'
  })

  // Computed boolean for auth state
  const isAuthenticated = computed(() => !!authToken.value)

  const login = (token: string) => {
    authToken.value = token   // Cookie automatically set SSR + client
  }

  const logout = () => {
    authToken.value = null    // Removes cookie on both sides
    navigateTo('/login')
  }

  const getToken = () => authToken.value

  return {
    isAuthenticated,
    login,
    logout,
    getToken
  }
}
