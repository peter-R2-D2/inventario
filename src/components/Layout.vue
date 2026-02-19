<template>
  <div class="app-layout">
    <SideBar />
    <div class="main-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import SideBar from '@/components/SideBar.vue'
</script>

<style scoped>
.app-layout {
  display: flex;
}

.main-content {
  margin-left: 250px;
  width: calc(100% - 250px);
  min-height: 100vh;
  background: var(--bg-primary);
}

@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
    width: 100%;
    padding-top: 60px;
  }
}
</style>
