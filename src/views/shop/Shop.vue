<template>
  <topTag title="店铺管理">
    <el-button slot="btn" size="mini" type="primary">添加商品</el-button>
    <el-form ref="form" :model="form" label-width="80px">
      <el-form-item label="店铺名称">
        <el-input v-model="form.name"></el-input>
      </el-form-item>
      <el-form-item label="店铺公告">
        <el-input v-model="form.bulletin" type="textarea" autosize></el-input>
      </el-form-item>
      <el-form-item label="店铺头像">
        <el-upload
        class="avatar-uploader"
        :action="BASE_URL+'/shop/upload'"
        :show-file-list="false"
        :on-success="handleAvatarSuccess"
      >
        <img v-if="form.avatar" :src="form.avatar" class="avatar" />
        <i v-else class="el-icon-plus avatar-uploader-icon"></i>
      </el-upload>
      </el-form-item>
      <el-form-item label="店铺图片">
        <el-upload
        :action="BASE_URL+'/shop/upload'"
          list-type="picture-card"
          :on-preview="handlePictureCardPreview"
        >
          <i class="el-icon-plus"></i>
        </el-upload>
        <el-dialog :visible.sync="dialogVisible">
          <img width="100%" :src="dialogImageUrl" />
        </el-dialog>
      </el-form-item>
      <el-form-item label="配送费">
        <el-input-number
          v-model="form.deliveryPrice"
          :min="0"
          :precision="1"
        ></el-input-number>
      </el-form-item>
      <el-form-item label="配送时间">
        <el-input v-model="form.deliveryTime"></el-input>
      </el-form-item>
      <el-form-item label="店铺描述">
        <el-select v-model="form.description">
          <el-option value="美团专送"></el-option>
          <el-option value="蜂鸟专送"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="店铺评分">
        <el-rate v-model="form.score"> </el-rate>
      </el-form-item>
      <el-form-item label="销量">
        <el-input v-model="form.sellCount"></el-input>
      </el-form-item>
      <el-form-item label="活动">
        <el-checkbox-group v-model="form.supports">
          <el-checkbox
            label="在线支付满28减5"
            value="在线支付满28减5"
          ></el-checkbox>
          <el-checkbox
            label="vc无限橙果汁全场8折"
            value="vc无限橙果汁全场8折"
          ></el-checkbox>
          <el-checkbox label="单人精彩套餐" value="单人精彩套餐"></el-checkbox>
          <el-checkbox
            label="特价饮品8折抢购"
            value="特价饮品8折抢购"
          ></el-checkbox>
          <el-checkbox label="单人特色套餐" value="单人特色套餐"></el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="营业时间">
        <el-date-picker
          v-model="form.date"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item label="起送价格">
        <el-input v-model="form.deliveryTime"></el-input>
      </el-form-item>
    </el-form>
  </topTag>
</template>

<script>
import topTag from "../../components/topTag.vue";
import { shopInfo } from "@/api/shop.js";
import {BASE_URL} from "@/config/index.js";
export default {
  components: {
    topTag,
  },
  data() {
    return {
      form: {
        name: "",
        bulletin: "",
        avatar: "",
        deliveryPrice: 0,
        deliveryTime: 10,
        description: "",
        score: 4.5,
        sellCount: 100,
        supports: [],
        pics: [],
        date: [],
        minPrice: 20,
      },
      BASE_URL,
      dialogImageUrl: "",
      dialogVisible: false,
    };
  },
  methods: {
    handlePictureCardPreview(file) {
      this.dialogImageUrl = file.url;
      this.dialogVisible = true;
    },
    handleAvatarSuccess(response){
      console.log(response)
      this.form.avatar=BASE_URL + "/upload/shop/"+response.imgUrl
    }
  },
  created() {
    shopInfo({}).then((res) => {
      let data = res.data.data;
      data.avatar = BASE_URL + "/upload/shop/" + data.avatar;
      this.form = data;
    });
  },
};
</script>

<style lang="less" scoped>
/deep/.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
}
</style>
