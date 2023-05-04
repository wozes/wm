<template>
  <TopTag title="订单管理">
    <!-- 查询 -->
    <el-form :inline="true" :model="form" class="demo-form-inline" size="mini">
      <el-form-item label="订单号">
        <el-input v-model="form.orderNo" placeholder="订单号"></el-input>
      </el-form-item>
      <el-form-item label="收货人">
        <el-input v-model="form.consignee" placeholder="收货人"></el-input>
      </el-form-item>
      <el-form-item label="手机号">
        <el-input v-model="form.phone" placeholder="手机号"></el-input>
      </el-form-item>
      <el-form-item label="订单状态">
        <el-select v-model="form.orderState" placeholder="订单状态">
          <el-option label="区域一" value="shanghai"></el-option>
          <el-option label="区域二" value="beijing"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="活动时间">
        <el-col :span="11">
          <el-date-picker
            v-model="value1"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          >
          </el-date-picker></el-col
        >
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">查询</el-button>
      </el-form-item>
    </el-form>

    <!-- 搜索结果 -->
    <el-table
      :data="tableData"
      border
      height="250"
      size="small"
      style="width: 100%"
    >
      <el-table-column prop="orderNo" label="订单号" width="150">
      </el-table-column>
      <el-table-column prop="orderTime" label="下单时间" width="120">
      </el-table-column>
      <el-table-column prop="phone" label="联系电话" width="120">
      </el-table-column>
      <el-table-column prop="consignee" label="收货人" width="120">
      </el-table-column>
      <el-table-column prop="deliverAddress" label="配送地址" width="300">
      </el-table-column>
      <el-table-column prop="deliveryTime" label="送达时间" width="120">
      </el-table-column>
      <el-table-column prop="remarks" label="用户备注" width="120">
      </el-table-column>
      <el-table-column prop="orderAmount" label="订单金额" width="120">
      </el-table-column>
      <el-table-column prop="orderState" label="订单状态" width="120">
      </el-table-column>
      <el-table-column label="操作" width="100" fixed="right">
        <el-button @click="handleClick(scope.row)" type="text" size="small"
          >查看</el-button
        >
        <el-button type="text" size="small">编辑</el-button>
      </el-table-column>
    </el-table>
    <div class="block">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="curPage"
        :page-sizes="[3, 5, 10]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      >
      </el-pagination>
    </div>
  </TopTag>
</template>

<script>
import TopTag from "../../components/topTag.vue";

export default {
  components: { TopTag },
  data() {
    return {
      total: 0,
      curPage: 1,
      pageSize: 3,
      form: {
        orderNo: "",
        consignee: "",
        phone: "",
        orderState: "",
        data1: "",
        data2: "",
      },
      tableData: [
        {
          orderNo: "",
          consignee: "",
          phone: "",
          orderState: "",
          remarks: "",
          orderAmount: "",
          orderState: "",
          orderTime: "",
          deliverAddress: "",
          deliveryTime: "",
        },
        {
          orderNo: "",
          consignee: "",
          phone: "",
          orderState: "",
          remarks: "",
          orderAmount: "",
          orderState: "",
          orderTime: "",
          deliverAddress: "",
          deliveryTime: "",
        },
        {
          orderNo: "",
          consignee: "",
          phone: "",
          orderState: "",
          remarks: "",
          orderAmount: "",
          orderState: "",
          orderTime: "",
          deliverAddress: "",
          deliveryTime: "",
        },
        {
          orderNo: "",
          consignee: "",
          phone: "",
          orderState: "",
          remarks: "",
          orderAmount: "",
          orderState: "",
          orderTime: "",
          deliverAddress: "",
          deliveryTime: "",
        },
        {
          orderNo: "",
          consignee: "",
          phone: "",
          orderState: "",
          remarks: "",
          orderAmount: "",
          orderState: "",
          orderTime: "",
          deliverAddress: "",
          deliveryTime: "",
        },
      ],
    };
  },
  methods: {
    onSubmit() {},
    handleClick(row) {
      console.log(row);
    },
    handleSizeChange(size) {
      this.pageSize = size;
      this.getData();
    },
    handleCurrentChange(page) {
      this.curPage = page;
      this.getData();
    },
  },
};
</script>

<style lang="less" scoped>
/deep/ .el-table {
  margin-top: 50px;
}
.block {
  margin-top: 30px;
}
</style>
