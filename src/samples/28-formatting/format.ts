import { VIETNAM_OFFSET_MINUTES, formatDate, formatNumber, formatUsd, formatVnd } from "@cogover/sdk";
import type { NumberLocale } from "@cogover/sdk";
import type { SampleHandler, SampleInfo } from "../../sample.js";

/**
 * Formats numbers, money and dates without `Intl`: Runtime V2 has no `Intl`, and `toLocaleString` ignores its
 * locale there. The functions give the same text on Runtime V2, the previous runtime and Node.js, and throw a
 * `TypeError` for a value that is not a number, so a missing field is never formatted as text by mistake.
 */
export default {
    id: "formatting.format",
    method: "GET",
    path: "/formatting/format",
    summary: "Format a number, VND, USD and a date in GMT+7 without Intl (?value=1234567.891&locale=vi|en).",
    sdk: ["formatNumber", "formatVnd", "formatUsd", "formatDate", "VIETNAM_OFFSET_MINUTES", "NumberLocale"],
    file: "src/samples/28-formatting/format.ts",
    curl: `curl -s "$BASE/formatting/format?value=1234567.891&locale=vi"`,
} satisfies SampleInfo;

export const formattingFormat: SampleHandler = ({ request }) => {
    const value = Number(request.query.value ?? "1234567.891");
    const locale: NumberLocale = request.query.locale === "en" ? "en" : "vi";
    const at = Date.UTC(2026, 4, 29, 7, 5, 9);
    return {
        number: formatNumber(value, locale),
        twoDecimals: formatNumber(value, locale, 2, 2),
        vnd: formatVnd(Math.round(value)),
        usd: formatUsd(value),
        date: formatDate(at),
        dateTime: formatDate(at, "dd/MM/yyyy HH:mm"),
        utc: formatDate(at, "yyyy-MM-dd HH:mm 'UTC'", 0),
        offsetMinutes: VIETNAM_OFFSET_MINUTES,
    };
};
