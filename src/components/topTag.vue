<template>
   <el-card class="box-card">
    <div slot="header" class="clearfix">
        <span>{{title}}</span>
        <!-- 具名插槽 -->
        <slot name="btn"></slot>
      </div>
      <!-- 匿名插槽 -->
      <slot>
      </slot>
    </el-card>
</template>

<script>
export default{
    props:["title"]
}
</script>

<style lang="less" scoped>

  .clearfix{
    display: flex;
    justify-content: space-between;
  }
</style>