<template>
  <div class="error-msg">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 8v4m0 4h.01"/>
    </svg>
    <span>{{ message }}</span>
  </div>
</template>

<script setup>
defineProps({ message: String })
</script>

<style scoped>
.error-msg {
  display: flex;
  align-items: center;
  gap: .5rem;
  background: rgba(229,9,20,.15);
  color: #FF6B6B;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  max-width: 600px;
  margin: 0 auto;
  animation: fadeIn .4s ease-out;
  border: 1px solid rgba(229,9,20,.3);
}
</style>