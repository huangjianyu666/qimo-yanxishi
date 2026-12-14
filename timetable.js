// 期末考试安排（北京时间）。结束时间原图不完整，统一按“约 2 小时，以准考信息为准”。
window.TIMETABLE = [
  { id: 'ai', name: '人工智能导论', kind: '考试', field: '通识必修', exam: { date: '2026-12-29', start: '18:20', room: '学思楼1-C308', end: '约 2 小时，以准考信息为准' } },
  { id: 'ethics', name: '思想道德与法治', kind: '考试', field: '通识必修', exam: { date: '2026-12-30', start: '10:10', room: '学思楼3-C208', end: '约 2 小时，以准考信息为准' } },
  { id: 'history', name: '中国近现代史纲要', kind: '考试', field: '通识必修', exam: { date: '2026-12-30', start: '15:10', room: '学思楼3-B308', end: '约 2 小时，以准考信息为准' } },
  { id: 'math', name: '高等数学Ⅰ', kind: '考试', field: '学科基础', exam: { date: '2026-12-31', start: '08:30', room: '学思楼1-C209', end: '约 2 小时，以准考信息为准' } },
  { id: 'english', name: '大学英语Ⅰ', kind: '考试', field: '通识必修', exam: { date: '2026-12-31', start: '14:00', room: '学思楼3-C311', end: '约 2 小时，以准考信息为准' } }
];
for (const c of window.TIMETABLE) c.slots = [c.exam.date + ' ' + c.exam.start + ' 开考 · ' + c.exam.room];
