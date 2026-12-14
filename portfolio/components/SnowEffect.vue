<script setup lang="ts">
import { onMounted, ref } from 'vue';

interface Snowflake {
  left: number;
  char: string;
  fontSize: number;
  opacity: number;
  duration: number;
  delay: number;
}

const SNOWFLAKE_COUNT = 50;
const SNOWFLAKE_CHARS = ['❄', '❅', '❆'];
const FONT_SIZE_MIN = 12;
const FONT_SIZE_MAX = 24;
const OPACITY_MIN = 0.3;
const OPACITY_MAX = 0.85;
const DURATION_MIN = 6;
const DURATION_MAX = 14;
const MAX_FALL_DELAY = 14;

const isSnowEnabled = ref(true);
const snowflakes = ref<Snowflake[]>([]);

const generateSnowflakes = (): Snowflake[] =>
  Array.from({ length: SNOWFLAKE_COUNT }, () => ({
    left: Math.random() * 100,
    char: SNOWFLAKE_CHARS[Math.floor(Math.random() * SNOWFLAKE_CHARS.length)],
    fontSize: FONT_SIZE_MIN + Math.random() * (FONT_SIZE_MAX - FONT_SIZE_MIN),
    opacity: OPACITY_MIN + Math.random() * (OPACITY_MAX - OPACITY_MIN),
    duration: DURATION_MIN + Math.random() * (DURATION_MAX - DURATION_MIN),
    delay: -Math.random() * MAX_FALL_DELAY,
  }));

const snowflakeStyle = (flake: Snowflake) => ({
  left: `${flake.left}%`,
  opacity: flake.opacity,
  animationDuration: `${flake.duration}s`,
  animationDelay: `${flake.delay}s`,
  fontSize: `${flake.fontSize}px`,
});

onMounted(() => {
  snowflakes.value = generateSnowflakes();
});

const toggleSnow = () => {
  isSnowEnabled.value = !isSnowEnabled.value;
};
</script>

<template>
  <!-- ── Snow layers: fixed overlay, clicks pass through ── -->
  <div v-if="isSnowEnabled" class="snow-container" aria-hidden="true">
    <div
      v-for="(flake, index) in snowflakes"
      :key="index"
      class="snowflake"
      :style="snowflakeStyle(flake)"
    >
      {{ flake.char }}
    </div>
  </div>

  <!-- ── Floating snow toggle (bottom-right corner) ── -->
  <button
    type="button"
    class="snow-toggle"
    :aria-pressed="isSnowEnabled"
    :aria-label="isSnowEnabled ? $t('common.snow_effect_on') : $t('common.snow_effect_off')"
    @click="toggleSnow"
  >
    ❄️
  </button>
</template>

<style scoped>
.snow-container {
  position: fixed;
  inset: 0;
  z-index: 30;
  pointer-events: none;
  overflow: hidden;
}

.snowflake {
  position: absolute;
  top: 0;
  color: #ffffff;
  text-shadow: 0 0 5px #8ecae6;
  line-height: 1;
  animation: snow-fall linear infinite;
  will-change: transform;
}

@keyframes snow-fall {
  from {
    transform: translateY(-30px) rotate(-12deg);
  }
  to {
    transform: translateY(105vh) rotate(12deg);
  }
}

.snow-toggle {
  position: fixed;
  right: 1.5rem;
  bottom: 7.5rem;
  z-index: 35;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  font-size: 1.375rem;
  line-height: 1;
  border-radius: 9999px;
  border: 1px solid rgba(237, 241, 245, 0.15);
  background-color: rgba(3, 7, 18, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  cursor: pointer;
  pointer-events: auto;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.snow-toggle:hover {
  transform: scale(1.1);
  border-color: rgba(96, 165, 250, 0.5);
}

.snow-toggle:active {
  transform: scale(0.95);
}

@media (prefers-reduced-motion: reduce) {
  .snow-container {
    display: none;
  }
}
</style>
