<template>
  <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-2xl">
    <div v-if="loading" class="text-center py-20">
      <div class="inline-flex items-center gap-2 text-muted-foreground">
        <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Loading task...</span>
      </div>
    </div>
    
    <Alert v-else-if="error" variant="destructive" class="mb-6">
      {{ error }}
    </Alert>
    
    <template v-else>
      <div class="mb-6">
        <Button variant="ghost" size="sm" @click="goBack" class="mb-4 gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
            <path d="m12 19-7-7 7-7"></path>
            <path d="M19 12H5"></path>
          </svg>
          Back to Tasks
        </Button>
        <h1 class="text-3xl font-bold mb-2">Edit Task</h1>
        <p class="text-muted-foreground">Update task details</p>
        </div>

      <Card class="border-2 shadow-lg">
        <CardContent class="pt-6">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <Alert v-if="submitError" variant="destructive">
            {{ submitError }}
          </Alert>

          <div class="space-y-2">
              <label for="title" class="text-sm font-semibold">
                Task Title <span class="text-destructive">*</span>
            </label>
            <Input
              id="title"
              v-model="form.title"
              type="text"
              required
              :class="{ 'border-destructive': errors.title }"
                placeholder="e.g., Complete project documentation"
                class="h-11"
            />
              <p v-if="errors.title" class="text-sm text-destructive flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                {{ errors.title }}
              </p>
          </div>

          <div class="space-y-2">
              <label for="description" class="text-sm font-semibold">Description</label>
            <textarea
              id="description"
              v-model="form.description"
                rows="5"
                class="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                placeholder="Add details about this task..."
            ></textarea>
          </div>

          <div class="space-y-2">
              <label for="status" class="text-sm font-semibold">
              Status <span class="text-destructive">*</span>
            </label>
            <Select
              id="status"
              v-model="form.status"
              required
            >
                <SelectTrigger class="w-full h-11" :class="{ 'border-destructive': errors.status }">
                  <SelectValue placeholder="Select task status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="TODO">To Do</SelectItem>
                <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                <SelectItem value="DONE">Done</SelectItem>
              </SelectContent>
            </Select>
              <p v-if="errors.status" class="text-sm text-destructive flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                {{ errors.status }}
              </p>
          </div>

            <div class="flex justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="outline" @click="goBack" size="lg">
                Cancel
              </Button>
              <Button type="submit" :disabled="submitting" size="lg" class="gap-2">
                <svg v-if="submitting" class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              <span v-if="submitting">Updating...</span>
              <span v-else>Update Task</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
    </template>
  </div>
</template>

<script setup lang="ts">
import { apiService } from '~/services/api'

definePageMeta({
  middleware: 'auth',
  layout: 'default'
})

const route = useRoute()
const router = useRouter()

const taskId = computed(() => Number(route.params.id))

const form = reactive({
  title: '',
  description: '',
  status: '' as 'TODO' | 'IN_PROGRESS' | 'DONE' | '',
})

const errors = reactive({
  title: '',
  status: '',
})

const loading = ref(true)
const error = ref('')
const submitError = ref('')
const submitting = ref(false)

const loadTask = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const task = await apiService.getTask(taskId.value)
    form.title = task.title
    form.description = task.description || ''
    form.status = task.status
  } catch (err: any) {
    error.value = err.message || 'Failed to load task'
  } finally {
    loading.value = false
  }
}

const validateForm = () => {
  errors.title = ''
  errors.status = ''
  let isValid = true

  if (!form.title.trim()) {
    errors.title = 'Title is required'
    isValid = false
  }

  if (!form.status) {
    errors.status = 'Status is required'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  submitError.value = ''
  
  if (!validateForm()) {
    return
  }

  submitting.value = true

  try {
    await apiService.updateTask(taskId.value, {
      title: form.title,
      description: form.description,
      status: form.status as 'TODO' | 'IN_PROGRESS' | 'DONE',
    })
    
    await router.push('/tasks')
  } catch (err: any) {
    submitError.value = err.message || 'Failed to update task'
  } finally {
    submitting.value = false
  }
}

const goBack = () => {
  router.push('/tasks')
}

onMounted(() => {
  loadTask()
})
</script>
