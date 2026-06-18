import request from '@/utils/request'

// 新增学生
export function saveStudent(data) {
  return request({
    url: '/stu/save',
    method: 'post',
    data: data
  })
}

// 获取学生列表
export function getStudentList() {
  return request({
    url: '/stu/list',
    method: 'get'
  })
}

// 根据ID获取学生详情
export function getStudentById(id) {
  return request({
    url: `/stu/get/${id}`,
    method: 'get'
  })
}

// 根据ID删除学生
export function deleteStudent(id) {
  return request({
    url: `/stu/del/${id}`,
    method: 'delete'
  })
}
