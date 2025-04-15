<template>
<div class="lymain">
   <top-head></top-head>
   <router-view/>
</div>
</template>

<script>

import TopHead from './topHead.vue'
export default {
  components: { TopHead },

}
</script>

<style>
*{
  margin: 0;
  padding: 0;
}
.lymain{
  display: flex;
  flex-direction: row;
  width: 100vw;
  height: 100vh;
}
</style>