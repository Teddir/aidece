<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary/5 py-20 sm:py-32">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <div class="mb-8 inline-flex items-center rounded-full border bg-background/50 px-4 py-2 text-sm backdrop-blur">
            <span class="mr-2 h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span class="text-muted-foreground">Now available - Streamline your workflow</span>
          </div>
          
          <h1 class="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span class="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Task Management
            </span>
            <br>
            <span class="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>
          
          <p class="mb-10 text-lg text-muted-foreground sm:text-xl md:text-2xl">
            Organize your tasks, boost productivity, and achieve your goals with our intuitive task management platform.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              class="text-base px-8 py-6 h-auto"
              as-child
            >
              <NuxtLink to="/login">Get Started Free</NuxtLink>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              class="text-base px-8 py-6 h-auto"
              as-child
            >
              <NuxtLink to="/login">Sign In</NuxtLink>
            </Button>
          </div>
        </div>
      </div>
      
      <!-- Decorative elements -->
      <div class="absolute inset-0 -z-10 overflow-hidden">
        <div class="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6" aria-hidden="true">
          <div class="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-primary/20 to-primary/10 opacity-20" style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"></div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 sm:py-24">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center mb-16">
          <h2 class="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Everything you need to stay organized
          </h2>
          <p class="text-lg text-muted-foreground">
            Powerful features designed to help you manage tasks efficiently
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <Card class="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-primary">
                  <path d="M9 11l3 3L22 4"></path>
                  <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                </svg>
              </div>
              <CardTitle>Task Organization</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Create, organize, and prioritize your tasks with ease. Keep track of what matters most.
              </p>
            </CardContent>
          </Card>

          <!-- Feature 2 -->
          <Card class="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-primary">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"></path>
                </svg>
              </div>
              <CardTitle>Status Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Track your progress with status updates. Move tasks from TODO to IN_PROGRESS to DONE seamlessly.
              </p>
            </CardContent>
          </Card>

          <!-- Feature 3 -->
          <Card class="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-primary">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </div>
              <CardTitle>Search & Filter</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Quickly find tasks with powerful search and filtering options. Sort by date, title, or status.
              </p>
            </CardContent>
          </Card>

          <!-- Feature 4 -->
          <Card class="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-primary">
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <CardTitle>Multiple Views</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                View your tasks in card or table format. Choose the view that works best for you.
              </p>
            </CardContent>
          </Card>

          <!-- Feature 5 -->
          <Card class="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-primary">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <CardTitle>Secure & Private</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Your data is secure with JWT authentication. Your tasks are private and protected.
              </p>
            </CardContent>
          </Card>

          <!-- Feature 6 -->
          <Card class="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-primary">
                  <path d="M5 12h14"></path>
                  <path d="M12 5l7 7-7 7"></path>
                </svg>
              </div>
              <CardTitle>Fast & Responsive</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Built with modern technologies for a fast, responsive experience across all devices.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 sm:py-24 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Ready to get started?
          </h2>
          <p class="text-lg text-muted-foreground mb-8">
            Join thousands of users who are already managing their tasks more efficiently.
          </p>
          <Button 
            size="lg" 
            class="text-base px-8 py-6 h-auto"
            as-child
          >
            <NuxtLink to="/login">Start Managing Tasks</NuxtLink>
          </Button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { isAuthenticated } = useAuth()
const router = useRouter()

definePageMeta({
  layout: 'default'
})

// If authenticated, show homepage but don't auto-redirect
// Users can navigate to tasks via the header
</script>
