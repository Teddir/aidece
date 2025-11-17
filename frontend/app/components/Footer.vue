<template>
  <footer class="border-t bg-muted/40">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Brand -->
        <div class="space-y-4">
          <div class="flex items-center space-x-2">
            <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
              </svg>
            </div>
            <span class="text-lg font-bold">TaskFlow</span>
          </div>
          <p class="text-sm text-muted-foreground">
            Streamline your workflow with our modern task management system.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-sm font-semibold mb-4">Quick Links</h3>
          <ul class="space-y-2 text-sm">
            <li>
              <NuxtLink 
                v-if="isAuthenticated"
                to="/tasks" 
                class="text-muted-foreground hover:text-foreground transition-colors"
              >
                Tasks
              </NuxtLink>
              <span v-else class="text-muted-foreground">Tasks</span>
            </li>
            <li>
              <NuxtLink 
                v-if="isAuthenticated"
                to="/tasks/new" 
                class="text-muted-foreground hover:text-foreground transition-colors"
              >
                Create Task
              </NuxtLink>
              <span v-else class="text-muted-foreground">Create Task</span>
            </li>
          </ul>
        </div>

        <!-- Resources -->
        <div>
          <h3 class="text-sm font-semibold mb-4">Resources</h3>
          <ul class="space-y-2 text-sm text-muted-foreground">
            <li>Documentation</li>
            <li>Support</li>
            <li>API</li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-sm font-semibold mb-4">Contact</h3>
          <ul class="space-y-2 text-sm text-muted-foreground">
            <li>Email: support@taskflow.com</li>
            <li>Help Center</li>
          </ul>
        </div>
      </div>

      <div class="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
        <p class="text-sm text-muted-foreground">
          &copy; {{ new Date().getFullYear() }} TaskFlow. All rights reserved.
        </p>
        <div class="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#" class="hover:text-foreground transition-colors">Privacy</a>
          <a href="#" class="hover:text-foreground transition-colors">Terms</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { isAuthenticated } = useAuth()
</script>

