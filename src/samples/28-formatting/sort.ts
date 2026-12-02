import { compareVietnamese, sortVietnamese } from "@cogover/sdk";
import type { SampleHandler, SampleInfo } from "../../sample.js";

/**
 * Sorts Vietnamese names in alphabet order (a ă â b c d đ ...), then by tone mark, without `localeCompare`: on
 * Runtime V2 `localeCompare` compares character codes, so "Đức" would come after "Zalo".
 */
export default {
    id: "formatting.sort",
    method: "GET",
    path: "/formatting/sort",
    summary: "Sort Vietnamese names with sortVietnamese and compareVietnamese instead of localeCompare.",
    sdk: ["sortVietnamese", "compareVietnamese"],
    file: "src/samples/28-formatting/sort.ts",
    curl: `curl -s "$BASE/formatting/sort"`,
} satisfies SampleInfo;

const NAMES = ["Bình", "An", "Ân", "Đức", "Dũng", "Zalo", "Hạ", "Hà", "Ha"];

export const formattingSort: SampleHandler = () => {
    const people = NAMES.map((name, index) => ({ id: index + 1, name }));
    return {
        names: sortVietnamese(NAMES),
        byName: sortVietnamese(people, (person) => person.name).map((person) => person.id),
        descending: [...NAMES].sort((left, right) => compareVietnamese(right, left)),
    };
};
