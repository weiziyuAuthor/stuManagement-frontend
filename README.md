# 学生管理系统前端项目

> 基于 Vue 2 + Element UI + Webpack 的学生信息管理系统

## 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue.js | 2.5.2 | 前端框架 |
| Vue Router | 3.0.7 | 路由管理 |
| Vuex | 3.1.1 | 状态管理 |
| Element UI | 2.13.0 | UI组件库 |
| Axios | 0.22.0 | HTTP请求 |
| Webpack | 3.6.0 | 构建工具 |

## 项目结构

```
stu_frontend/
├── build/                  # Webpack构建配置
│   ├── build.js            # 生产环境构建脚本
│   ├── dev-client.js       # 开发客户端
│   ├── utils.js            # 构建工具函数
│   ├── vue-loader.conf.js  # Vue loader配置
│   ├── webpack.base.conf.js# 基础Webpack配置
│   ├── webpack.dev.conf.js # 开发环境配置
│   └── webpack.prod.conf.js# 生产环境配置
├── config/                 # 环境配置
│   ├── dev.env.js          # 开发环境变量
│   ├── index.js            # 主配置文件（含代理配置）
│   └── prod.env.js         # 生产环境变量
├── src/
│   ├── api/
│   │   └── student.js      # 学生相关API接口
│   ├── components/
│   │   └── Layout.vue      # 页面布局组件
│   ├── router/
│   │   └── index.js        # 路由配置
│   ├── utils/
│   │   └── request.js      # Axios请求封装
│   ├── views/
│   │   └── student/
│   │       └── StudentList.vue  # 学生列表页面
│   ├── vuex/
│   │   └── index.js        # Vuex状态管理
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── static/                 # 静态资源
├── index.html              # HTML模板
├── package.json            # 项目依赖
├── .babelrc                # Babel配置
├── .editorconfig           # 编辑器配置
├── .eslintrc.js            # ESLint配置
└── .postcssrc.js           # PostCSS配置
```

## 快速开始

### 1. 安装依赖

```bash
cd D:\source_code\stu_frontend
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

浏览器会自动打开 http://localhost:8080

### 3. 生产环境打包

```bash
npm run build
```

打包后的文件在 `dist/` 目录中。

## 后端接口配置

### 接口地址

项目通过 Webpack 代理将 `/api` 请求转发到后端服务：

| 前端请求 | 实际后端地址 |
|----------|--------------|
| `/api/stu/save` | `http://localhost:8086/stu/save` |
| `/api/stu/list` | `http://localhost:8086/stu/list` |
| `/api/stu/get/{id}` | `http://localhost:8086/stu/get/{id}` |
| `/api/stu/del/{id}` | `http://localhost:8086/stu/del/{id}` |

### 代理配置

在 `config/index.js` 中配置：

```javascript
proxyTable: {
  '/api': {
    target: 'http://localhost:8086',  // 后端地址
    changeOrigin: true,
    pathRewrite: {
      '^/api': ''  // 去掉 /api 前缀
    }
  }
}
```

### 后端接口要求

后端需要返回以下格式的数据：

**成功响应**：
```json
{
  "code": 200,
  "data": { ... },
  "message": "success"
}
```

**失败响应**：
```json
{
  "code": 500,
  "message": "错误信息"
}
```

**列表接口返回**：
```json
{
  "code": 200,
  "data": [
    {
      "id": 1,
      "username": "张三",
      "grade": "一年级",
      "age": 20,
      "addr": "北京市朝阳区"
    }
  ]
}
```

## API接口说明

### 1. 新增学生

```javascript
POST /stu/save
```

**请求体**：
```json
{
  "username": "张三",
  "grade": "一年级",
  "age": 20,
  "addr": "北京市朝阳区"
}
```

### 2. 获取学生列表

```javascript
GET /stu/list
```

**响应**：
```json
{
  "code": 200,
  "data": [
    { "id": 1, "username": "张三", "grade": "一年级", "age": 20, "addr": "北京市朝阳区" }
  ]
}
```

### 3. 获取学生详情

```javascript
GET /stu/get/{id}
```

### 4. 删除学生

```javascript
DELETE /stu/del/{id}
```

## 功能说明

### 学生列表页面

- **数据展示**：表格展示所有学生信息（序号、姓名、年级、年龄、地址）
- **新增学生**：点击"新增学生"按钮，弹出表单对话框
- **编辑学生**：点击"编辑"按钮，弹出预填数据的表单对话框
- **删除学生**：点击"删除"按钮，弹出确认对话框后删除
- **表单验证**：姓名、年级、年龄、地址均为必填项

## 常见问题

### Q1: 启动后无法访问后端接口？

确保后端服务运行在 `http://localhost:8086`，或修改 `config/index.js` 中的代理配置。

### Q2: 跨域问题？

开发环境通过 Webpack 代理解决跨域问题，生产环境需要后端配置 CORS 或使用 Nginx 反向代理。

### Q3: 如何修改后端地址？

修改 `config/index.js` 中的 `proxyTable.target`：

```javascript
proxyTable: {
  '/api': {
    target: 'http://your-backend-url',  // 修改这里
    changeOrigin: true,
    pathRewrite: {
      '^/api': ''
    }
  }
}
```

## 开发指南

### 添加新页面

1. 在 `src/views/` 下创建新的 `.vue` 文件
2. 在 `src/router/index.js` 中添加路由配置
3. 在 `src/api/` 下创建对应的 API 接口文件

### 调用后端接口

```javascript
import { getStudentList } from '@/api/student'

// 在组件方法中调用
getStudentList()
  .then(res => {
    console.log(res.data)
  })
  .catch(err => {
    console.error(err)
  })
```
