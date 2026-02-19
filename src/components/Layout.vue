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
  background: #f5f5f5;
}
</style>
