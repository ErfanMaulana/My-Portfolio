export const supportedLocales = ["en", "id"] as const;

export type Locale = (typeof supportedLocales)[number];

export function resolveLocale(value: string | undefined): Locale {
  return value === "id" ? "id" : "en";
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends readonly (infer Item)[]
    ? readonly DeepPartial<Item>[]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};
