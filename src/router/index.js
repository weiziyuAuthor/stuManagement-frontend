import Vue from 'vue'
import Router from 'vue-router'
import Layout from '@/components/Layout'
import StudentList from '@/views/student/StudentList'

Vue.use(Router)

const router = new Router({
  routes: [
    {
      path: '/',
      redirect: '/student'
    },
    {
      path: '/student',
      component: Layout,
      children: [
        {
          path: '',
          name: 'StudentList',
          component: StudentList,
          meta: {
            title: '学生管理'
          }
        }
      ]
    }
  ]
})

export default router
