<template>
  <TopTag title="商品添加">
    <el-form label-width="100px" size="mini">
      <el-form-item label="商品名称" prop="name">
        <el-input
          v-model="form.name"
          type="text"
          placeholder="商品名称"
          class="inp"
        ></el-input>
      </el-form-item>
      <el-form-item label="商品分类" prop="category">
        <el-select v-model="form.category" placeholder="请选择商品分类">
          <el-option
            v-for="item in categories"
            :key="item.cateName"
            :label="item.cateName"
            :value="item.cateName"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="商品价格" prop="price">
        <el-input-number
          v-model="form.price"
          @change="handleChange"
          :min="0"
          :precision="2"
        ></el-input-number>
      </el-form-item>
      <el-form-item label="商品图片">
        <el-upload
          class="avatar-uploader"
          :action="BASE_URL + '/users/avatar_upload'"
          :show-file-list="false"
          :on-success="handleAvatarSuccess"
          :before-upload="beforeAvatarUpload"
        >
          <img v-if="form.imgUrl" :src="form.imgUrl" class="avatar" />
          <i v-else class="el-icon-plus avatar-uploader-icon"></i>
        </el-upload>
      </el-form-item>
      <el-form-item label="商品评论" prop="goodsDesc">
        <el-input
          type="textarea"
          :rows="2"
          v-model="form.goodsDesc"
          placeholder="请输入商品评价"
          class="inp"
        >
        </el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="mini" @click="submit">添加商品</el-button>
      </el-form-item>
    </el-form>
  </TopTag>
</template>

<script>
import TopTag from "../../components/topTag.vue";
import { BASE_URL } from "@/config/index.js";
import { goodsCateName,goodAdd } from "../../api/goods.js";
export default {
  components: { TopTag },
  data() {
    return {
      BASE_URL,
      categories:[],
      form: { name: "", price: "", category:"", imgUrl: "", goodsDesc: "" },
    };
  },
  methods: {
    //上传图片地址
    handleAvatarSuccess(response) {
      console.log(response);
      this.form.imgUrl = BASE_URL + response.imgUrl;
      this.imgList=this.form.imgUrl.split('/')
      console.log(this.imgList)
    },
    //判断图片大小类型
    beforeAvatarUpload(file) {
      console.log(file);
      const styleList = ["image/png", "image/jpeg", "image/jpg"];
      if (file.size > 1024 * 1024) {
        this.$message({
          type: "error",
          message: "文件过大",
        });
        return false;
      }
      if (!styleList.includes(file.type)) {
        this.$message({
          type: "error",
          message: "样式错误",
        });
        return false;
      }
    },
    handleChange(value) {
      console.log(value);
    },
    //获取商品分类列表
    getCategory() {
      goodsCateName().then((res) => {
        console.log(res.data)
        this.categories = res.data.categories;
      });
    },
    //提交列表，利用浅拷贝方式展开表单，修改图片路径
    submit(){
      console.log(this.form)
      let data={...this.form,imgUrl:this.form.imgUrl.split("/").pop()}
      goodAdd(data).then((res)=>{
        console.log(res.data);
        if(res.data.code===0){
          this.$message({
            type:"success",
            message:"商品添加成功"
          })
          //提交成功后清空列表，避免误操作
          this.form={}
          this.$router.push("/GoodList");
        }else if(res.data.code===1 || res.data.code===5001){
          this.$message({
            type:"error",
            message:"商品添加错误！！！！"
          })
        }
      })
    }
  },
  //data创建后返回数据到表单分类
  created() {
    this.getCategory();
  },
};
</script>

<style lang="less" scoped>
/deep/ .avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
/deep/ .inp {
  width: 300px;
}
</style>
