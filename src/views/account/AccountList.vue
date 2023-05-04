<template>
  <div class="forms">
    <!-- //卡片背景 -->
    <toptag :title="title">
      <!-- //账号列表 -->
      <el-table
        ref="table"
        :data="tableData"
        tooltip-effect="dark"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"> </el-table-column>
        <el-table-column prop="account" label="账号">
          <!-- <template slot-scope="scope">{{ scope.row.account }}</template> -->
        </el-table-column>

        <el-table-column prop="userGroup" label="用户组"> </el-table-column>
        <el-table-column prop="ctime" label="创建时间" show-overflow-tooltip>
        </el-table-column>
        <el-table-column label="操作">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleEdit(scope.row)"
              >编辑</el-button
            >
            <el-button
              size="mini"
              type="danger"
              @click="handleDelete(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      <!-- //分页功能 -->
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
      <!-- //删除和选择按钮 -->
      <el-button type="primary" size="mini" class="btn1" @click="removeTable"
        >批量删除</el-button
      >
      <el-button type="danger" size="mini" class="btn1" @click="cancelTable"
        >取消选择</el-button
      >
      <el-dialog
        title="修改账号"
        :visible="show"
        width="30%"
        :before-close="handleClose"
      >
        <el-form :model="form">
          <el-form-item label="账户名">
            <el-input
              v-model="form.account"
              autocomplete="off"
              class="int1"
            ></el-input>
          </el-form-item>
          <el-form-item label="用户组">
            <el-select v-model="form.userGroup">
              <el-option label="超级管理员" value="超级管理员"></el-option>
              <el-option label="普通管理员" value="普通管理员"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="close()">取 消</el-button>
          <el-button type="primary" @click="handleEnter()">确 定</el-button>
        </div>
      </el-dialog>
    </toptag>
  </div>
</template>

<script>
import toptag from "@/components/topTag.vue";
import { accountList, accountEdit, accountDel,accountMulDel} from "../../api/user";
export default {
  components: {
    toptag,
  },
  created() {
    this.getData();
  },
  data() {
    return {
      tableData: [],
      multipleSelection: [],
      show: false,
      curPage: 1,
      pageSize: 3,
      title: "账号列表",
      total:0,
      form: {
        account: "",
        userGroup: "",
      },
      ids: [],
      id:0,
      idString:""
    };
  },
  methods: {
    toggleSelection(rows) {
      if (rows) {
        rows.forEach((row) => {
          this.$refs.table.toggleRowSelection(row);
        });
      } else {
        this.$refs.table.clearSelection();
      }
    },
    handleSelectionChange(val) {
      console.log(val);
      this.ids = val.map((v) => v.id);
      console.log(this.ids);
    },
    handleSizeChange(size) {
      this.pageSize = size;
      this.getData();
    },
    handleCurrentChange(page) {
      this.curPage = page;
      this.getData();
    },
    close() {
      this.show = false;
    },
    handleClose() {
      this.show = false;
    },
    removeTable() {
      if (this.ids.length) {
        console.log("发送请求");
        //转换为字符串
        this.idString="["+this.ids.join()+"]";
        console.log(typeof this.idString);
        //批量删除数据
        accountMulDel({
          ids:this.idString,
        }).then((res)=>{
          //删除成功
          console.log(res.data);
          this.getData();
        })
        
      } else {
        this.$message({
          type: "error",
          message: "请选择删除的账号",
        });
      }
      this.getData();
    },
    handleDelete(row) {
      this.id=row.id
      this.delDate();
      this.getData();
    },
    handleEdit(row){
      this.show = true;
      console.log( row);
      this.form.account = row.account;
      this.form.userGroup=row.userGroup;
      this.id=row.id;
    },
    cancelTable() {
      if (!this.ids.length) {
        this.$message({
          type: "error",
          message: "请选择删除的账号",
        });
      } else {
        this.$refs.table.clearSelection();
      }
    },
    handleEnter(){
      this.editData();
      this.getData();
    },
    getData() {
      accountList({
        //当前页面
        currentPage: this.curPage,
        //每页条数
        pageSize: this.pageSize,
      }).then((res) => {
        //获取数据
        console.log(res.data.data);
        //时间处理
        res.data.data.map((v)=>{
          return v.ctime=v.ctime.split("T")[0];
        })
        //表单赋值
        this.tableData = res.data.data;
        this.total = res.data.total;
      });
    },
    delDate() {
      accountDel({
        id: this.id,
      }).then((res) => {
        //账号删除成功
        console.log(res.data);
      });
    },
    editData(){
      accountEdit({
        id:this.id,
        account:this.form.account,
        userGroup:this.form.userGroup
      }).then((res)=>{
        console.log(this.form)
        //密码修改成功
        console.log(res.data)
        this.show=false
      })
    }
  },
};
</script>

<style lang="less" scoped>
.forms {
  margin: 15px;
  .block {
    margin-top: 20px;
  }
  .btn1 {
    margin-top: 20px;
  }
  .int1 {
    width: 70%;
  }
}
</style>
