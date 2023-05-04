<template>
<div class="lymain">
    <layout-left></layout-left>
    <layout-right></layout-right>
</div>
</template>

<script>
import LayoutRight from './layoutright.vue'
import LayoutLeft from './LayoutLeft.vue';
export default {
  components: { LayoutRight, LayoutLeft },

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