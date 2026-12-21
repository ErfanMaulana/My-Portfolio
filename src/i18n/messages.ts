import { en } from "@/i18n/dictionaries/en";
import { id } from "@/i18n/dictionaries/id";
import type { Locale } from "@/i18n/locale";

export type Messages = typeof en;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeWithEnglishFallback(english: unknown, localized: unknown): unknown {
  if (Array.isArray(english) && Array.isArray(localized)) {
    const merged = english.map((item, index) =>
      localized[index] === undefined
        ? item
        : mergeWithEnglishFallback(item, localized[index]),
    );

    return [...merged, ...localized.slice(english.length)];
  }

  if (!isRecord(english) || !isRecord(localized)) {
    return localized ?? english;
  }

  const merged: Record<string, unknown> = { ...english };

  for (const [key, value] of Object.entries(localized)) {
    if (value === undefined) continue;

    merged[key] = mergeWithEnglishFallback(english[key], value);
  }

  return merged;
}

export function getMessages(locale: Locale): Messages {
  return locale === "id"
    ? (mergeWithEnglishFallback(en, id) as Messages)
    : en;
}
