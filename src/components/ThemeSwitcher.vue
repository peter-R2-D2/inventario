<template>
  <div class="theme-switcher">
    <label>Tema:</label>
    <select v-model="themeStore.theme" @change="themeStore.setTheme(themeStore.theme)" class="neu-select">
      <option value="light">☀️ Claro</option>
      <option value="auto">🌓 Automático</option>
      <option value="dark">🌙 Oscuro</option>
    </select>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()
</script>

<style scoped>
.theme-switcher {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

label {
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 500;
}

select {
  flex: 1;
  font-size: 0.85rem;
}
</style>
