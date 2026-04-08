<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  source: String,
  value: String
})

const percent = ref(0)

const normalize = (val, src) => {
  if (src.includes('Internet Movie Database')) {
    const [n] = val.split('/'); return (parseFloat(n) / 10) * 100
  }
  if (src.includes('Rotten Tomatoes')) {
    return parseInt(val)
  }
  if (src.includes('Metacritic')) {
    const [n] = val.split('/'); return (parseInt(n) / 100) * 100
  }
  return 0
}

onMounted(() => {
  setTimeout(() => {
    percent.value = normalize(props.value, props.source)
  }, 100)
})
</script>

<template>
  <div class="rating-bar">
    <div class="label">{{ source }}</div>
    <div class="bar-wrapper">
      <div class="bar" :style="{ width: percent + '%' }"></div>
      <div class="bar-glow" :style="{ width: percent + '%' }"></div>
    </div>
    <div class="value">{{ value }}</div>
  </div>
</template>

<style scoped>
.rating-bar {
  display: flex;
  align-items: center;
  gap: .8rem;
  font-size: .95rem;
  padding: .3rem 0;
}
.label { 
  flex: 0 0 140px; 
  color: #CCCCCC; 
  font-weight: 500;
  font-size: .9rem;
}
.bar-wrapper {
  flex: 1;
  height: 12px;
  background: #222;
  border-radius: 6px;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 2px 4px rgba(0,0,0,.3);
}
.bar {
  height: 100%;
  background: linear-gradient(90deg, #E50914, #FF2D55, #FF6B6B);
  border-radius: 6px;
  transition: width 1.2s cubic-bezier(.2,.8,.4,1);
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 12px rgba(229,9,20,.6), 0 0 20px rgba(255,45,85,.4);
}
.bar::after {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.4), transparent);
  animation: shimmer 1.8s infinite;
  opacity: 0.6;
}
.bar-glow {
  position: absolute;
  top: -3px; left: 0;
  height: 18px;
  background: linear-gradient(90deg, transparent, rgba(229,9,20,.7), transparent);
  filter: blur(10px);
  transition: width 1.2s cubic-bezier(.2,.8,.4,1);
  pointer-events: none;
}
.value { 
  flex: 0 0 70px; 
  text-align: right; 
  color: #FFFFFF; 
  font-weight: 700;
  font-size: .9rem;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
</style>