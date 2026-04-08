<script setup>
import { ref } from 'vue'
const emit = defineEmits(['search'])
const props = defineProps({ loading: Boolean })

const query = ref('')
const inputRef = ref(null)

const submit = (e) => {
  e.preventDefault()
  if (query.value.trim()) {
    emit('search', query.value.trim())
    inputRef.value?.blur()
  }
}
</script>

<template>
  <form class="search-form" @submit="submit">
    <div class="input-group">
      <input
        ref="inputRef"
        v-model="query"
        type="text"
        placeholder="Search any movie..."
        class="search-input"
        :disabled="props.loading"
      />
      <button
        type="submit"
        class="search-button"
        :disabled="props.loading || !query.trim()"
      >
        <svg v-if="!props.loading" xmlns="http://www.w3.org/2000/svg" width="22" height="22"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"
          stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <div v-else class="spinner"></div>
      </button>
    </div>
  </form>
</template>

<style scoped>
.search-form { max-width: 650px; margin: 0 auto; }
.input-group {
  display: flex;
  background: rgba(25, 25, 40, 0.8);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(229,9,20,0.2);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(0,0,0,.5), 0 0 0 1px rgba(255,45,85,.1);
  transition: all .3s ease;
  position: relative;
}
.input-group::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(229,9,20,.1), transparent);
  opacity: 0;
  transition: opacity .3s;
  pointer-events: none;
}
.input-group:hover::before { opacity: 1; }
.input-group:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 40px rgba(0,0,0,.6), 0 0 0 1px #E50914, 0 0 25px rgba(229,9,20,.4);
  border-color: #E50914;
}

.search-input {
  flex: 1;
  padding: 1.2rem 1.5rem;
  font-size: 1.1rem;
  background: transparent;
  border: none;
  color: #fff;
  outline: none;
  font-weight: 500;
}
.search-input::placeholder { color: #888; transition: color .3s; }
.input-group:focus-within .search-input::placeholder { color: #aaa; }

.search-button {
  background: linear-gradient(135deg, #E50914, #FF2D55);
  border: none;
  width: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all .3s ease;
  position: relative;
  overflow: hidden;
}
.search-button::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(255,255,255,.4), transparent);
  opacity: 0;
  transition: opacity .3s;
}
.search-button:hover::after { opacity: 1; }
.search-button:hover:not(:disabled) {
  background: linear-gradient(135deg, #FF2D55, #FF6B6B);
  transform: scale(1.08);
  box-shadow: 0 0 25px rgba(229,9,20,.7), 0 8px 20px rgba(255,45,85,.4);
}
.search-button:disabled { opacity: .5; cursor: not-allowed; }

.spinner {
  width: 20px; height: 20px;
  border: 2.5px solid #fff;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>