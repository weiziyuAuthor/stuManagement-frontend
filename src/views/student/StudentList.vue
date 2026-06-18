<template>
  <div class="student-container">
    <!-- 页面标题和操作区 -->
    <div class="page-header">
      <h2 class="page-title">
        <i class="el-icon-user"></i>
        学生信息管理
      </h2>
      <el-button type="primary" icon="el-icon-plus" @click="handleAdd">新增学生</el-button>
    </div>

    <!-- 数据表格 -->
    <el-card class="table-card" shadow="hover">
      <el-table
        :data="studentList"
        v-loading="loading"
        element-loading-text="加载中..."
        border
        stripe
        style="width: 100%"
        :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
      >
        <el-table-column type="index" label="序号" width="60" align="center"></el-table-column>
        <el-table-column prop="username" label="姓名" min-width="120" align="center"></el-table-column>
        <el-table-column prop="grade" label="年级" min-width="100" align="center"></el-table-column>
        <el-table-column prop="age" label="年龄" min-width="80" align="center"></el-table-column>
        <el-table-column prop="addr" label="地址" min-width="200" align="center"></el-table-column>
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button type="danger" size="mini" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 空数据提示 -->
      <div v-if="!loading && studentList.length === 0" class="empty-data">
        <i class="el-icon-document"></i>
        <p>暂无数据</p>
      </div>
    </el-card>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="500px"
      :close-on-click-modal="false"
    >
      <el-form
        ref="studentForm"
        :model="studentForm"
        :rules="formRules"
        label-width="80px"
        label-position="right"
      >
        <el-form-item label="姓名" prop="username">
          <el-input v-model="studentForm.username" placeholder="请输入学生姓名" clearable></el-input>
        </el-form-item>
        <el-form-item label="年级" prop="grade">
          <el-select v-model="studentForm.grade" placeholder="请选择年级" style="width: 100%" clearable>
            <el-option label="一年级" value="一年级"></el-option>
            <el-option label="二年级" value="二年级"></el-option>
            <el-option label="三年级" value="三年级"></el-option>
            <el-option label="四年级" value="四年级"></el-option>
            <el-option label="五年级" value="五年级"></el-option>
            <el-option label="六年级" value="六年级"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input-number v-model="studentForm.age" :min="1" :max="100" style="width: 100%"></el-input-number>
        </el-form-item>
        <el-form-item label="地址" prop="addr">
          <el-input v-model="studentForm.addr" type="textarea" :rows="3" placeholder="请输入学生地址" clearable></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getStudentList, saveStudent, getStudentById, deleteStudent } from '@/api/student'

export default {
  name: 'StudentList',
  data() {
    return {
      // 表格数据
      studentList: [],
      loading: false,

      // 对话框
      dialogVisible: false,
      dialogTitle: '新增学生',
      isEdit: false,

      // 表单数据
      studentForm: {
        id: null,
        username: '',
        grade: '',
        age: null,
        addr: ''
      },

      // 表单验证规则
      formRules: {
        username: [
          { required: true, message: '请输入学生姓名', trigger: 'blur' },
          { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
        ],
        grade: [
          { required: true, message: '请选择年级', trigger: 'change' }
        ],
        age: [
          { required: true, message: '请输入年龄', trigger: 'blur' }
        ],
        addr: [
          { required: true, message: '请输入地址', trigger: 'blur' }
        ]
      },

      // 提交加载状态
      submitLoading: false
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    // 获取学生列表
    fetchData() {
      this.loading = true
      getStudentList()
        .then(res => {
          // 兼容两种返回格式: { code: 200, data: [...] } 或直接返回数组
          this.studentList = res.data || res || []
        })
        .catch(() => {
          this.studentList = []
        })
        .finally(() => {
          this.loading = false
        })
    },

    // 新增学生
    handleAdd() {
      this.dialogTitle = '新增学生'
      this.isEdit = false
      this.resetForm()
      this.dialogVisible = true
    },

    // 编辑学生
    handleEdit(row) {
      this.dialogTitle = '编辑学生'
      this.isEdit = true
      this.studentForm = {
        id: row.id,
        username: row.username,
        grade: row.grade,
        age: row.age,
        addr: row.addr
      }
      this.dialogVisible = true
    },

    // 删除学生
    handleDelete(row) {
      this.$confirm(`确定要删除学生 "${row.username}" 吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          deleteStudent(row.id)
            .then(() => {
              this.$message.success('删除成功')
              this.fetchData()
            })
            .catch(() => {
              this.$message.error('删除失败')
            })
        })
        .catch(() => {})
    },

    // 提交表单
    handleSubmit() {
      this.$refs.studentForm.validate(valid => {
        if (valid) {
          this.submitLoading = true
          saveStudent(this.studentForm)
            .then(() => {
              this.$message.success(this.isEdit ? '编辑成功' : '新增成功')
              this.dialogVisible = false
              this.fetchData()
            })
            .catch(() => {
              this.$message.error(this.isEdit ? '编辑失败' : '新增失败')
            })
            .finally(() => {
              this.submitLoading = false
            })
        }
      })
    },

    // 重置表单
    resetForm() {
      this.studentForm = {
        id: null,
        username: '',
        grade: '',
        age: null,
        addr: ''
      }
      this.$nextTick(() => {
        if (this.$refs.studentForm) {
          this.$refs.studentForm.clearValidate()
        }
      })
    }
  }
}
</script>

<style scoped>
.student-container {
  padding: 0;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-title {
  font-size: 22px;
  color: #303133;
  font-weight: 600;
  display: flex;
  align-items: center;
}

.page-title i {
  margin-right: 10px;
  color: #667eea;
}

.table-card {
  border-radius: 8px;
}

.empty-data {
  text-align: center;
  padding: 60px 0;
  color: #909399;
}

.empty-data i {
  font-size: 64px;
  color: #c0c4cc;
}

.empty-data p {
  margin-top: 16px;
  font-size: 14px;
}

.dialog-footer {
  text-align: right;
}
</style>
