<script setup>
import RatingBar from './RatingBar.vue'
defineProps({ movie: Object })
</script>

<template>
  <div class="movie-card" v-if="movie">
    <div class="poster">
      <img 
        :src="movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/12121C/333?text=No+Poster'" 
        alt="Poster"
        loading="lazy"
      />
      <div class="poster-overlay"></div>
    </div>
    <div class="details">
      <h2 class="title">{{ movie.Title }} <span class="year">({{ movie.Year }})</span></h2>
      <p class="genre"><strong>Genre:</strong> {{ movie.Genre }}</p>
      <p class="plot">{{ movie.Plot }}</p>
      <p class="actors"><strong>Actors:</strong> {{ movie.Actors }}</p>

      <div class="ratings">
        <RatingBar
          v-for="r in movie.Ratings"
          :key="r.Source"
          :source="r.Source"
          :value="r.Value"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.movie-card {
  display: flex;
  background: rgba(20, 20, 35, 0.75);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0,0,0,.6), 0 0 0 1px rgba(255,45,85,.08);
  border: 1px solid rgba(229,9,20,0.2);
  transition: all .4s cubic-bezier(.2,.8,.4,1);
  animation: cardEnter .8s ease-out;
}
.movie-card:hover {
  transform: translateY(-10px) scale(1.015);
  border-color: #E50914;
  box-shadow: 0 30px 70px rgba(0,0,0,.7), 0 0 0 1px #E50914, 0 0 40px rgba(229,9,20,.5), 0 0 80px rgba(255,45,85,.3);
}

.poster {
  flex: 0 0 300px;
  position: relative;
  overflow: hidden;
}
.poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .6s ease;
}
.poster:hover img { transform: scale(1.05); }
.poster-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(11,11,21,.8), transparent 60%);
  pointer-events: none;
}

.details {
  flex: 1;
  padding: 2.2rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  background: linear-gradient(to right, rgba(18,18,28,.95), rgba(20,20,35,.9));
}
.title {
  font-size: 2.1rem;
  font-weight: 900;
  color: #F5F5F5;
  line-height: 1.2;
  text-shadow: 0 2px 8px rgba(0,0,0,.4);
}
.year { font-weight: 500; color: #FF6B6B; font-size: .9em; }
.genre, .actors { color: #ccc; font-size: .95rem; }
.plot { line-height: 1.7; color: #ddd; font-size: 1rem; }

.ratings { margin-top: auto; display: flex; flex-direction: column; gap: 1rem; }

@keyframes cardEnter {
  from { opacity: 0; transform: translateY(30px) scale(0.96); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

@media (max-width: 768px) {
  .movie-card { flex-direction: column; }
  .poster { flex: none; height: 380px; }
  .details { padding: 1.8rem; }
}
</style>