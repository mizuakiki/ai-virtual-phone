import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { MainApp } from "@/components/main-app";

type HomePageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

// 首次进入（或本地缓存被清空）时先去预载页，把资源一小段一小段搬进本地缓存。
// 预载完成后会写入 kil_boot_ready 这个 cookie，之后就能像以前一样直接进应用。
export default async function HomePage({ searchParams }: HomePageProps) {
  const store = await cookies();
  const booted = store.get("kil_boot_ready")?.value === "1";
  if (!booted) {
    const params = searchParams ? await searchParams : {};
    if (!params.app) redirect("/loader.html");
  }
  return <MainApp />;
}
