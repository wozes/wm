<template>
  <div class="rightmain">
      <top-head></top-head>
      <div class="bottom">
          <router-view/>
      </div>
  </div>
</template>

<script>
import TopHead from './topHead.vue'

export default {
 components:{
     TopHead,
 }
}
</script>

<style lang="less" scoped>
.rightmain{
    display: flex;
    flex-direction: column;
    height:100%;
    flex: 1;
}
.bottom{
    flex: 1;
    background-color: #eee;
}
</style>