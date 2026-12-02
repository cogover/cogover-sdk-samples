import { createRouter } from "@cogover/sdk";
import { formattingFormat } from "../samples/28-formatting/format.js";
import { formattingSort } from "../samples/28-formatting/sort.js";

/** Samples of `src/samples/28-formatting/`, mounted by `src/main.ts` under `/formatting`. */
export const formattingRoutes = createRouter();
formattingRoutes.get("/format", formattingFormat);
formattingRoutes.get("/sort", formattingSort);
