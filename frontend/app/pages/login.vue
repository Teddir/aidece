<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 p-4 sm:p-6">
    <div class="w-full max-w-md">
      <!-- Logo and Welcome -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-4 shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8">
            <path d="M9 11l3 3L22 4"></path>
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
          </svg>
        </div>
        <h1 class="text-3xl font-bold mb-2 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Welcome Back
        </h1>
        <p class="text-muted-foreground">Sign in to continue to TaskFlow</p>
      </div>

      <Card class="shadow-xl border-2">
        <CardContent class="pt-6">
          <form @submit.prevent="handleLogin" class="space-y-5">
          <Alert v-if="error" variant="destructive" class="mb-4">
            {{ error }}
          </Alert>
          
          <div class="space-y-2">
            <label for="username" class="text-sm font-medium">Username</label>
            <Input
              id="username"
              v-model="form.username"
              type="text"
              required
              :class="{ 'border-destructive': errors.username }"
              placeholder="Enter your username"
                class="h-11"
            />
            <p v-if="errors.username" class="text-sm text-destructive">{{ errors.username }}</p>
          </div>
          
          <div class="space-y-2">
            <label for="password" class="text-sm font-medium">Password</label>
            <Input
              id="password"
              v-model="form.password"
              type="password"
              required
              :class="{ 'border-destructive': errors.password }"
              placeholder="Enter your password"
                class="h-11"
            />
            <p v-if="errors.password" class="text-sm text-destructive">{{ errors.password }}</p>
          </div>
          
            <Button type="submit" :disabled="loading" class="w-full h-11 text-base font-medium">
              <span v-if="loading" class="flex items-center gap-2">
                <svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing in...
              </span>
              <span v-else>Sign In</span>
          </Button>
        </form>
        
          <div class="mt-6 p-4 bg-muted/50 rounded-lg border">
            <p class="text-sm font-semibold mb-3 text-center">Demo Credentials</p>
            <div class="space-y-2 text-sm">
              <div class="flex items-center justify-between p-2 bg-background rounded">
                <span class="text-muted-foreground">Username:</span>
                <span class="font-mono font-medium">admin</span>
              </div>
              <div class="flex items-center justify-between p-2 bg-background rounded">
                <span class="text-muted-foreground">Password:</span>
                <span class="font-mono font-medium">admin123</span>
              </div>
            </div>
          </div>

          <div class="mt-6 text-center">
            <NuxtLink to="/" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
              ← Back to Home
            </NuxtLink>
        </div>
      </CardContent>
    </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { apiService } from '~/services/api'

definePageMeta({
  layout: false,
  middleware: 'auth'
})

const { login } = useAuth()
const router = useRouter()

const form = reactive({
  username: '',
  password: '',
})

const errors = reactive({
  username: '',
  password: '',
})

const error = ref('')
const loading = ref(false)

const validateForm = () => {
  errors.username = ''
  errors.password = ''
  let isValid = true

  if (!form.username.trim()) {
    errors.username = 'Username is required'
    isValid = false
  }

  if (!form.password.trim()) {
    errors.password = 'Password is required'
    isValid = false
  }

  return isValid
}

const handleLogin = async () => {
  error.value = ''
  
  if (!validateForm()) {
    return
  }

  loading.value = true

  try {
    const response = await apiService.login({
      username: form.username,
      password: form.password,
    })
    
    login(response.token)
    await router.push('/tasks')
  } catch (err: any) {
    error.value = err.message || 'Invalid username or password'
  } finally {
    loading.value = false
  }
}
</script>
