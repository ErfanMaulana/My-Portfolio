import "server-only";

import { cookies } from "next/headers";
import { resolveLocale } from "@/i18n/locale";

export async function getRequestLocale() {
  const cookieStore = await cookies();
  return resolveLocale(cookieStore.get("NEXT_LOCALE")?.value);
}
