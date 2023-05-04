<template>
  <div class="card">
    <i class="photo" :class="cartList.name"></i>
    <div class="title">
      <span>{{ cartList.price }}</span>
      <span>{{ cartList.num }}</span>
    </div>
  </div>
</template>

<script>
export default {
  props: ["cartList"]
    
  
};
</script>

<style lang="less" scoped>
.card {
  width: 120px;
  height: 40px;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: white;
  .photo {
    border-radius: 5px;
    font-size: 42px;
  }
  .title {
    height: 60px;
    flex: 1;
    font: 12px "微软雅黑";
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
}
</style>