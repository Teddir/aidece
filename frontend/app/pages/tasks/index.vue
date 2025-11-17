<template>
  <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div>
        <h1 class="text-3xl sm:text-4xl font-bold mb-2">My Tasks</h1>
        <p class="text-muted-foreground">
          {{ filteredTasks.length }} {{ filteredTasks.length === 1 ? 'task' : 'tasks' }}
          <span v-if="searchQuery || filterStatus !== 'ALL'">found</span>
        </p>
      </div>
      <Button @click="navigateToCreate" size="lg" class="gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
          <path d="M5 12h14"></path>
          <path d="M12 5v14"></path>
        </svg>
        Create Task
      </Button>
    </div>

    <!-- Search and Filters Section -->
    <Card class="mb-6 border-2">
      <CardContent class="pt-6">
        <div class="space-y-4">
          <div class="relative">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <Input
              v-model="searchQuery"
              type="text"
              placeholder="Search tasks by title or description..."
              class="w-full pl-10 h-11"
            />
          </div>
          
          <div class="flex flex-wrap gap-3 items-center">
            <Select v-model="filterStatus" class="min-w-[150px]">
              <SelectTrigger class="h-10">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Status</SelectItem>
                <SelectItem value="TODO">To Do</SelectItem>
                <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                <SelectItem value="DONE">Done</SelectItem>
              </SelectContent>
            </Select>
            
            <Select v-model="sortBy" class="min-w-[150px]">
              <SelectTrigger class="h-10">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="createdAt">Date</SelectItem>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="status">Status</SelectItem>
              </SelectContent>
            </Select>
            
            <Select v-model="sortOrder" class="min-w-[150px]">
              <SelectTrigger class="h-10">
                <SelectValue placeholder="Order" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desc">Descending</SelectItem>
                <SelectItem value="asc">Ascending</SelectItem>
              </SelectContent>
            </Select>
            
            <div class="flex gap-1 ml-auto border rounded-lg p-1">
              <Button
                variant="ghost"
                size="icon"
                @click="viewMode = 'card'"
                :class="{ 'bg-primary text-primary-foreground': viewMode === 'card' }"
                title="Card View"
                class="h-8 w-8"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
                  <rect width="7" height="9" x="3" y="3" rx="1"></rect>
                  <rect width="7" height="5" x="14" y="3" rx="1"></rect>
                  <rect width="7" height="9" x="14" y="12" rx="1"></rect>
                  <rect width="7" height="5" x="3" y="16" rx="1"></rect>
                </svg>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                @click="viewMode = 'table'"
                :class="{ 'bg-primary text-primary-foreground': viewMode === 'table' }"
                title="Table View"
                class="h-8 w-8"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
                  <path d="M12 3v18"></path>
                  <rect width="18" height="18" x="3" y="3" rx="2"></rect>
                  <path d="M3 9h18"></path>
                  <path d="M3 15h18"></path>
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-20">
      <div class="inline-flex items-center gap-2 text-muted-foreground">
        <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Loading tasks...</span>
      </div>
    </div>
    
    <!-- Error State -->
    <Alert v-else-if="error" variant="destructive" class="mb-6">
      {{ error }}
    </Alert>
    
    <!-- Empty State -->
    <Card v-else-if="filteredTasks.length === 0" class="text-center py-16 border-2 border-dashed">
      <CardContent>
        <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8 text-muted-foreground">
            <path d="M9 11l3 3L22 4"></path>
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
          </svg>
        </div>
        <h3 class="text-lg font-semibold mb-2">
          {{ searchQuery || filterStatus !== 'ALL' ? 'No tasks match your filters' : 'No tasks yet' }}
        </h3>
        <p class="text-muted-foreground mb-6">
          {{ searchQuery || filterStatus !== 'ALL' ? 'Try adjusting your search or filters.' : 'Get started by creating your first task!' }}
        </p>
        <Button v-if="!searchQuery && filterStatus === 'ALL'" @click="navigateToCreate" size="lg" class="gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
            <path d="M5 12h14"></path>
            <path d="M12 5v14"></path>
          </svg>
          Create Your First Task
        </Button>
      </CardContent>
    </Card>
    
    <!-- Card View -->
    <template v-else-if="viewMode === 'card'">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <Card
          v-for="task in displayedTasks"
          :key="task.id"
          class="cursor-pointer hover:shadow-xl hover:border-primary/50 transition-all duration-200 border-2 group"
          @click="navigateToEdit(task.id)"
        >
          <CardHeader class="pb-3">
            <div class="flex justify-between items-start gap-2">
              <CardTitle class="text-lg flex-1 group-hover:text-primary transition-colors">{{ task.title }}</CardTitle>
              <Badge :variant="getStatusVariant(task.status)" class="shrink-0">
                {{ getStatusDisplay(task.status) }}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p class="text-sm text-muted-foreground mb-4 line-clamp-3 min-h-[3.75rem]">
              {{ task.description || 'No description provided' }}
            </p>
            <div class="flex justify-between items-center pt-4 border-t">
              <div class="flex items-center gap-1.5 text-xs text-muted-foreground">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span>{{ formatDate(task.createdAt) }}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                class="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                @click.stop="handleDelete(task.id)"
                :disabled="deletingId === task.id"
              >
                <svg v-if="deletingId !== task.id" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
                <svg v-else class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <!-- Load More Button for Card View -->
      <div v-if="hasMoreCards" class="flex justify-center mt-6">
        <Button @click="loadMoreCards" variant="outline" class="w-full sm:w-auto">
          Load More ({{ displayedTasks.length }} / {{ filteredTasks.length }})
        </Button>
      </div>
    </template>
    
    <!-- Table View -->
    <template v-else>
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="task in paginatedTasks"
              :key="task.id"
              class="cursor-pointer"
              @click="navigateToEdit(task.id)"
            >
              <TableCell class="font-medium">{{ task.title }}</TableCell>
              <TableCell class="text-muted-foreground max-w-[300px] truncate">
                {{ task.description || 'No description' }}
              </TableCell>
              <TableCell>
                <Badge :variant="getStatusVariant(task.status)">
                  {{ getStatusDisplay(task.status) }}
                </Badge>
              </TableCell>
              <TableCell class="text-sm text-muted-foreground">
                {{ formatDate(task.createdAt) }}
              </TableCell>
              <TableCell @click.stop>
                <Button
                  variant="destructive"
                  size="sm"
                  @click="handleDelete(task.id)"
                  :disabled="deletingId === task.id"
                >
                  {{ deletingId === task.id ? 'Deleting...' : 'Delete' }}
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>
      
      <!-- Pagination for Table View -->
      <Card v-if="totalPages > 1" class="mt-6">
        <CardContent class="pt-6">
          <div class="flex flex-col gap-4">
            <div class="text-center text-sm text-muted-foreground">
              Showing {{ ((currentPage - 1) * itemsPerPage) + 1 }} - {{ Math.min(currentPage * itemsPerPage, filteredTasks.length) }} of {{ filteredTasks.length }} tasks
            </div>
            <div class="flex flex-wrap justify-center items-center gap-2">
              <Button
                variant="outline"
                @click="goToPage(currentPage - 1)"
                :disabled="currentPage === 1"
              >
                Previous
              </Button>
              
              <div class="flex gap-1">
                <template v-for="page in visiblePages" :key="page">
                  <Button
                    v-if="page !== -1"
                    variant="outline"
                    size="icon"
                    @click="goToPage(page)"
                    :class="{ 'bg-primary text-primary-foreground': page === currentPage }"
                  >
                    {{ page }}
                  </Button>
                  <span v-else class="px-2 py-1 text-muted-foreground">...</span>
                </template>
              </div>
              
              <Button
                variant="outline"
                @click="goToPage(currentPage + 1)"
                :disabled="currentPage === totalPages"
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </template>
  </div>
</template>

<script setup lang="ts">
import { apiService, type Task } from '~/services/api'

definePageMeta({
  middleware: 'auth',
  layout: 'default'
})

const { isAuthenticated } = useAuth()
const router = useRouter()

const tasks = ref<Task[]>([])
const loading = ref(true)
const error = ref('')
const deletingId = ref<number | null>(null)

// Search and filter state
const searchQuery = ref('')
const filterStatus = ref<'ALL' | 'TODO' | 'IN_PROGRESS' | 'DONE'>('ALL')
const sortBy = ref<'createdAt' | 'title' | 'status'>('createdAt')
const sortOrder = ref<'asc' | 'desc'>('desc')
const viewMode = ref<'card' | 'table'>('card')

// Pagination state
const itemsPerPage = 10 // Items per page for table view
const currentPage = ref(1) // Current page for table view
const itemsToShow = ref(12) // Initial items to show for card view
const itemsPerLoad = 12 // Items to load per "Load More" click

const loadTasks = async () => {
  loading.value = true
  error.value = ''
  
  try {
    tasks.value = await apiService.getTasks()
  } catch (err: any) {
    error.value = err.message || 'Failed to load tasks'
  } finally {
    loading.value = false
  }
}

const handleDelete = async (id: number) => {
  if (!confirm('Are you sure you want to delete this task?')) {
    return
  }

  deletingId.value = id
  
  try {
    await apiService.deleteTask(id)
    await loadTasks()
  } catch (err: any) {
    alert(err.message || 'Failed to delete task')
  } finally {
    deletingId.value = null
  }
}

const navigateToCreate = () => {
  router.push('/tasks/new')
}

const navigateToEdit = (id: number) => {
  router.push(`/tasks/${id}`)
}

const getStatusDisplay = (status: string) => {
  const statusMap: Record<string, string> = {
    TODO: 'To Do',
    IN_PROGRESS: 'In Progress',
    DONE: 'Done'
  }
  return statusMap[status] || status
}

const getStatusVariant = (status: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
  const variantMap: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    TODO: 'secondary',
    IN_PROGRESS: 'default',
    DONE: 'outline'
  }
  return variantMap[status] || 'default'
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// Computed property for filtered and sorted tasks
const filteredTasks = computed(() => {
  let result = [...tasks.value]
  
  // Filter by search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(task => 
      task.title.toLowerCase().includes(query) ||
      (task.description && task.description.toLowerCase().includes(query))
    )
  }
  
  // Filter by status
  if (filterStatus.value) {
    result = result.filter(task => filterStatus.value === 'ALL' || task.status === filterStatus.value)
  }
  
  // Sort tasks
  result.sort((a, b) => {
    let aValue: any
    let bValue: any
    
    if (sortBy.value === 'title') {
      aValue = a.title.toLowerCase()
      bValue = b.title.toLowerCase()
    } else if (sortBy.value === 'status') {
      aValue = a.status
      bValue = b.status
    } else {
      // createdAt
      aValue = new Date(a.createdAt).getTime()
      bValue = new Date(b.createdAt).getTime()
    }
    
    if (sortOrder.value === 'asc') {
      return aValue > bValue ? 1 : aValue < bValue ? -1 : 0
    } else {
      return aValue < bValue ? 1 : aValue > bValue ? -1 : 0
    }
  })
  
  return result
})

// Computed property for paginated tasks (table view)
const paginatedTasks = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredTasks.value.slice(start, end)
})

// Computed property for displayed tasks (card view)
const displayedTasks = computed(() => {
  return filteredTasks.value.slice(0, itemsToShow.value)
})

// Computed property for total pages (table view)
const totalPages = computed(() => {
  return Math.ceil(filteredTasks.value.length / itemsPerPage)
})

// Computed property to check if there are more cards to load
const hasMoreCards = computed(() => {
  return itemsToShow.value < filteredTasks.value.length
})

// Computed property for visible page numbers
const visiblePages = computed(() => {
  const pages: number[] = []
  const total = totalPages.value
  const current = currentPage.value
  
  if (total <= 7) {
    // Show all pages if 7 or fewer
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    // Show first page
    pages.push(1)
    
    if (current > 3) {
      pages.push(-1) // Ellipsis
    }
    
    // Show pages around current
    const start = Math.max(2, current - 1)
    const end = Math.min(total - 1, current + 1)
    
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    
    if (current < total - 2) {
      pages.push(-1) // Ellipsis
    }
    
    // Show last page
    pages.push(total)
  }
  
  return pages
})

// Functions for pagination
const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    // Scroll to top of table
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Function for load more (card view)
const loadMoreCards = () => {
  itemsToShow.value += itemsPerLoad
}

onMounted(() => {
  loadTasks()
})

// Reset pagination when filters/search change
watch([searchQuery, filterStatus, sortBy, sortOrder, viewMode], () => {
  currentPage.value = 1
  itemsToShow.value = 12
})

// Reload tasks when authentication state changes (e.g., after relogin)
watch(isAuthenticated, (authenticated) => {
  if (authenticated) {
    loadTasks()
  }
})
</script>
