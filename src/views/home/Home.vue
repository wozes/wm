<template>
  <div class="nav">
    <div class="home">
      <div v-for="(item, index) in cartList" :key="item.id">
        <Card :cartList="cartList[index]"></Card>
      </div>
    </div>
    <main id="main"></main>
  </div>
</template>

<script>
import Card from "../../components/Card.vue";
export default {
  components: {
    Card,
  },
  data() {
    return {
      cartList: [
        { id: 1, name: "el-icon-s-goods", price: "总订单", num: "666" },
        { id: 2, name: "el-icon-wallet", price: "总销售额", num: "666" },
        { id: 3, name: "el-icon-notebook-2", price: "今日订单数", num: "666" },
        { id: 4, name: "el-icon-coin", price: "今日销售额", num: "666" },
      ],
    };
  },
  methods: {
    retu() {
      const chartDom = document.getElementById("main");
      const myChart = this.$echarts.init(chartDom);
      const option = {
        title:{
          text:"数据统计"
        },
        xAxis: {
          type: "category",
          data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            data: [120, 200, 150, 80, 70, 110, 130],
            type: "bar",
          },
        ],
      };
      option && myChart.setOption(option);
    },
  },
  mounted() {
    this.retu();
  },
};
</script>
<style lang="less" scoped>
.home {
  width: 100%;
  height: 120px;
  display: flex;
  margin: 15px 10px;
  justify-content: space-around;
  align-items: center;
}
#main {
  width: 80%;
  height: 500px;
  margin: 0 auto;
  background-color: white;
  padding: 20px;
}
</style>