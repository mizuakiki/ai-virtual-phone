import { redirect } from "next/navigation";

// 临时：首页直接跳到数据急救页，用于在桌面图标(PWA)的存储环境内读取本地数据。
// 数据取完后把本文件恢复为：
// import { MainApp } from "@/components/main-app";
// export default function HomePage() { return <MainApp />; }
export default function HomePage() {
  redirect("/rescue.html");
}
