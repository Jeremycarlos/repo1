import type { SharedData } from './types'

export const shared: SharedData = {
  name: '你的姓名',
  nameEn: 'Your Name',
  avatarUrl: '/avatar.jpg',
  email: 'hello@example.com',
  github: 'https://github.com/yourname',
  linkedin: 'https://linkedin.com/in/yourname',
  location: '北京 / 上海（可远程）',
  education: [
    {
      school: '某某大学',
      degree: '硕士',
      major: '计算机科学与技术',
      period: '2021.09 – 2024.06',
      gpa: '3.8 / 4.0',
      honors: ['国家奖学金', '优秀毕业生'],
    },
    {
      school: '某某大学',
      degree: '学士',
      major: '软件工程',
      period: '2017.09 – 2021.06',
      gpa: '3.7 / 4.0',
    },
  ],
}
