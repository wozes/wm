<template>
  <topTag title="商品分类">
    <el-button slot="btn" type="primary" size="mini">添加商品</el-button>

    <!-- 表格 -->
    <el-table :data="list">
      <el-table-column label="序号" type="index"> </el-table-column>
      <el-table-column label="分类名称" prop="name">
        <template slot-scope="scope">
            <el-input v-if="scope.row.isEdit" v-model="scope.row.name"></el-input>
            <span v-else>{{scope.row.name}}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否启用" prop="state">
        <!-- 作用域插槽 -->
        <el-switch
          slot-scope="scope"
          v-model="scope.row.state"
          active-color="#13ce66"
          inactive-color="#ff4949"
          :disabled="!scope.row.isEdit"
        >
        </el-switch>
      </el-table-column>
      <el-table-column label="操作">
        <template slot-scope="scope">
          <el-button size="mini" @click="handleEdit(scope.row)" :type="scope.row.isEdit?'success':'default'">{{scope.row.isEdit?"完成":"编辑"}}</el-button>
          <el-button size="mini" type="danger" @click="handleDelete(scope.row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页功能 -->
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
  </topTag>
</template>

<script>
import topTag from "@/components/topTag.vue";
export default {
  components: {
    topTag,
  },
  data() {
    return {
      list: [
        { id: 1, name: "热销榜", state: true,isEdit:false },
        { id: 2, name: "单人精彩套餐", state: true ,isEdit:false },
        { id: 3, name: "冰爽", state: true ,isEdit:false },
        { id: 4, name: "精选热菜", state: true ,isEdit:false },
        { id: 5, name: "精选凉菜", state: true ,isEdit:false },
      ],
      curPage: 1,
      pageSize: 3,
      total:0,
    };
  },
  methods:{
    handleDelete(row) {
      this.id=row.id
      this.delDate();
      this.getData();
    },
    handleEdit(item){
      item.isEdit=!item.isEdit;
    },
    handleSizeChange(size) {
      this.pageSize = size;
      this.getData();
    },
    handleCurrentChange(page) {
      this.curPage = page;
      this.getData();
    },
    //获取数据
    getData() {
      // accountList({
      //   //当前页面
      //   currentPage: this.curPage,
      //   //每页条数
      //   pageSize: this.pageSize,
      // }).then((res) => {
      //   //获取数据
      //   console.log(res.data.data);
      //   //时间处理
      //   res.data.data.map((v)=>{
      //     return v.ctime=v.ctime.split("T")[0];
      //   })
      //   //表单赋值
      //   this.tableData = res.data.data;
      //   this.total = res.data.total;
      // });
    },
  }
};
</script>

<style lang="less" scoped>
  .block{
    margin-top: 30px;
  }
</style>
