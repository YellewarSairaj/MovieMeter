<script setup>
import { ref } from 'vue'
import SearchBar from './components/SearchBar.vue'
import MovieCard from './components/MovieCard.vue'
import ErrorMessage from './components/ErrorMessage.vue'
import { searchMovie } from './services/omdbApi'

const movie = ref(null)
const error = ref('')
const loading = ref(false)

const handleSearch = async (query) => {
  if (!query.trim()) return
  loading.value = true
  error.value = ''
  movie.value = null

  try {
    const data = await searchMovie(query)
    if (data.Response === 'False') {
      error.value = data.Error || 'Movie not found.'
    } else {
      movie.value = data
    }
  } catch (err) {
    error.value = 'Network error. Please try again later.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="app-container">
    <header class="header">
      <h1 class="logo">
        <span class="glow">Movie</span><span class="accent">Meter</span>
      </h1>
      <SearchBar @search="handleSearch" :loading="loading" />
    </header>

    <main class="main-content">
      <transition name="fade-slide" mode="out-in">
        <ErrorMessage v-if="error" :key="'error'" :message="error" />
        <MovieCard v-else-if="movie" :key="movie.imdbID" :movie="movie" />
        <div v-else-if="loading" :key="'skeleton'" class="skeleton-card">
          <div class="skeleton-poster"></div>
          <div class="skeleton-details">
            <div class="skeleton-line long"></div>
            <div class="skeleton-line"></div>
            <div class="skeleton-line short"></div>
            <div class="skeleton-line medium"></div>
          </div>
        </div>
        <div v-else :key="'placeholder'" class="placeholder">
          <p>Search for a movie to see ratings, plot, and details</p>
        </div>
      </transition>
    </main>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  background: 
    radial-gradient(circle at 10% 90%, rgba(229,9,20,0.25) 0%, transparent 40%),
    radial-gradient(circle at 90% 10%, rgba(255,45,85,0.2) 0%, transparent 40%),
    linear-gradient(135deg, #0B0B15 0%, #12121C 100%);
  color: #E8E8E8;
  padding: 2rem 1rem;
  position: relative;
  overflow: hidden;
}
.app-container::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.02 0"/></filter><rect width="100" height="100" filter="url(%23n)" opacity="0.06"/></svg>') repeat;
  pointer-events: none;
  z-index: 0;
}

.header { text-align: center; margin-bottom: 3rem; position: relative; z-index: 1; }
.logo {
  font-size: 3.6rem;
  font-weight: 900;
  background: linear-gradient(90deg, #E50914, #FF2D55, #FF6B6B);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 2rem 0;
  letter-spacing: -2.5px;
  text-shadow: 0 0 20px rgba(229,9,20,0.5), 0 0 40px rgba(255,45,85,0.3);
  animation: logoPulse 4s ease-in-out infinite;
}
.glow { text-shadow: 0 0 20px rgba(255,255,255,0.6); }
.accent { color: #E50914; }

@keyframes logoPulse {
  0%, 100% { text-shadow: 0 0 20px rgba(229,9,20,0.5), 0 0 40px rgba(255,45,85,0.3); }
  50% { text-shadow: 0 0 30px rgba(229,9,20,0.7), 0 0 60px rgba(255,45,85,0.5); }
}

.main-content { max-width: 900px; margin: 0 auto; position: relative; z-index: 1; }

.skeleton-card {
  display: flex;
  background: rgba(20, 20, 35, 0.75);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 15px 40px rgba(0,0,0,.5);
  animation: pulse 1.8s ease-in-out infinite;
  border: 1px solid rgba(229,9,20,0.15);
}
.skeleton-poster {
  flex: 0 0 300px;
  background: linear-gradient(90deg, #1a1a2e 25%, #222233 50%, #1a1a2e 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}
.skeleton-details {
  flex: 1;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.skeleton-line {
  height: 16px;
  background: linear-gradient(90deg, #1a1a2e 25%, #222233 50%, #1a1a2e 75%);
  background-size: 200% 100%;
  border-radius: 8px;
  animation: loading 1.5s infinite;
}
.long { width: 80%; }
.medium { width: 60%; }
.short { width: 40%; }

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}

.fade-slide-enter-active, .fade-slide-leave-active { transition: all .5s cubic-bezier(.4,0,.2,1); }
.fade-slide-enter-from { opacity: 0; transform: translateY(20px) scale(0.98); }
.fade-slide-leave-to { opacity: 0; transform: translateY(-20px) scale(0.98); }

.placeholder {
  text-align: center;
  padding: 5rem 1rem;
  font-size: 1.2rem;
  color: #777;
  animation: fadeIn .8s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

@media (max-width: 640px) {
  .logo { font-size: 2.5rem; }
  .app-container { padding: 1.5rem .5rem; }
}
</style>