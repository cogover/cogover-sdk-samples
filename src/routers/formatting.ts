import { createRouter } from "@cogover/sdk";
import { formattingFormat } from "../samples/28-formatting/format.js";
import { formattingSort } from "../samples/28-formatting/sort.js";
import { formattingTimeZones } from "../samples/28-formatting/time-zones.js";

/** Samples of `src/samples/28-formatting/`, mounted by `src/main.ts` under `/formatting`. */
export const formattingRoutes = createRouter();
formattingRoutes.get("/format", formattingFormat);
formattingRoutes.get("/sort", formattingSort);
formattingRoutes.get("/time-zone", formattingTimeZones);
