<template>
  <header class="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between">
        <!-- Logo -->
        <NuxtLink 
          :to="'/'" 
          class="flex items-center space-x-2 group"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground group-hover:bg-primary/90 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
              <path d="M9 11l3 3L22 4"></path>
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
            </svg>
          </div>
          <span class="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            TaskFlow
          </span>
        </NuxtLink>

        <!-- Navigation -->
        <nav class="flex items-center gap-2 sm:gap-4">
          <template v-if="isAuthenticated">
            <NuxtLink 
              to="/tasks" 
              class="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-md hover:bg-accent"
              active-class="text-foreground bg-accent"
            >
              Tasks
            </NuxtLink>
            <Button 
              variant="ghost" 
              size="sm"
              @click="handleLogout"
              class="gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
              Logout
            </Button>
          </template>
          <template v-else>
            <Button 
              variant="ghost" 
              size="sm"
              as-child
            >
              <NuxtLink to="/login">Sign In</NuxtLink>
            </Button>
            <Button 
              size="sm"
              as-child
            >
              <NuxtLink to="/login">Get Started</NuxtLink>
            </Button>
          </template>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const { logout, isAuthenticated } = useAuth()

const handleLogout = () => {
  logout()
}
</script>

