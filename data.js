// 生活记录系统 · 发布版空骨架（由 build_publish.py 生成，请勿手改）
//
// 这个文件故意是空的。
//   页面本身不含任何记录，真实数据以密文存在私有仓库里，
//   解锁后由浏览器解密、写进本机 localStorage，再顶替这个空基座渲染。
//
// 所以：这个文件被谁看到都无所谓，它一条记录都没有。
// 想改内容请改 life-log/data.js（本机那份），然后重新跑 build_publish.py。
window.LIFE_DATA = {
  version: 12,
  updated: "",
  focus: null,
  briefConfig: { enabled: true, time: "07:30", evening: false, eveningTime: "21:30", notify: false },
  briefs: [],
  goals: [],
  advisors: [],
  advice: [],
  quadrant: [],
  notes: [],
  ideas: [],
  reminders: [],
  concepts: [],
  relations: [],
  entries: []
};
