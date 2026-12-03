import {
    TIME_ZONE_DATA_VERSION,
    ValidationError,
    formatInTimeZone,
    fromZonedParts,
    isSupportedTimeZone,
    resolveZonedParts,
    supportedTimeZones,
    timeZoneOffsetMinutes,
    toZonedParts,
} from "@cogover/sdk";
import type {
    FromZonedPartsOptions,
    ZonedDisambiguation,
    ZonedParts,
    ZonedPartsInput,
    ZonedResolution,
} from "@cogover/sdk";
import type { SampleHandler, SampleInfo } from "../../sample.js";

/**
 * Works with the time of any IANA time zone without `Intl`: Runtime V2 has no `Intl`, so
 * `toLocaleString(..., { timeZone })` and `Intl.DateTimeFormat({ timeZone })` are not available. The SDK carries
 * the rules of the tz database itself and gives the same result on Runtime V2, the previous runtime and Node.js.
 * A wall-clock time skipped by a daylight saving change (a gap) or repeated by one (an overlap) is resolved by
 * `disambiguation`.
 */
export default {
    id: "formatting.time-zones",
    method: "GET",
    path: "/formatting/time-zone",
    summary: "Show an instant, a start of day and a wall-clock time in an IANA time zone without Intl (?zone=America/New_York&date=2026-03-08&time=02:30&disambiguation=compatible).",
    sdk: ["TIME_ZONE_DATA_VERSION", "isSupportedTimeZone", "supportedTimeZones", "timeZoneOffsetMinutes", "toZonedParts",
        "resolveZonedParts", "fromZonedParts", "formatInTimeZone", "ZonedDisambiguation", "ZonedPartsInput", "ZonedParts",
        "ZonedResolution", "FromZonedPartsOptions"],
    file: "src/samples/28-formatting/time-zones.ts",
    curl: `curl -s "$BASE/formatting/time-zone?zone=America/New_York&date=2026-03-08&time=02:30"`,
} satisfies SampleInfo;

const DISAMBIGUATIONS: readonly ZonedDisambiguation[] = ["compatible", "earlier", "later", "reject"];
const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME = /^(\d{2}):(\d{2})$/;
/** A query parameter given once, or the default. */
const query = (value: string | readonly string[] | undefined, fallback: string): string =>
    typeof value === "string" ? value : fallback;

export const formattingTimeZones: SampleHandler = ({ request }) => {
    const zone = query(request.query.zone, "America/New_York");
    if (!isSupportedTimeZone(zone)) {
        throw new ValidationError(`Unknown time zone: ${zone}`);
    }
    const date = DATE.exec(query(request.query.date, "2026-03-08"));
    const time = TIME.exec(query(request.query.time, "02:30"));
    const requested = query(request.query.disambiguation, "compatible");
    const disambiguation = DISAMBIGUATIONS.find(value => value === requested);
    if (!date || !time || !disambiguation) {
        throw new ValidationError("Expected date=yyyy-MM-dd, time=HH:mm and disambiguation=compatible|earlier|later|reject");
    }

    // An instant seen from the zone: what Intl.DateTimeFormat({ timeZone }).formatToParts() gave.
    const at = Date.UTC(2026, 4, 29, 7, 5, 9);
    const parts: ZonedParts = toZonedParts(at, zone);

    // A wall-clock time in the zone turned into an instant. The parts are checked: an impossible date throws.
    const day: ZonedPartsInput = { year: Number(date[1]), month: Number(date[2]), day: Number(date[3]) };
    let startOfDay: number;
    let resolution: ZonedResolution;
    try {
        startOfDay = fromZonedParts(day, zone);
        resolution = resolveZonedParts({ ...day, hour: Number(time[1]), minute: Number(time[2]) }, zone);
    } catch (error) {
        if (error instanceof RangeError) throw new ValidationError(error.message);
        throw error;
    }
    const options: FromZonedPartsOptions = { disambiguation };
    let instant: number | null = null;
    let rejected: string | null = null;
    try {
        instant = fromZonedParts({ ...day, hour: Number(time[1]), minute: Number(time[2]) }, zone, options);
    } catch (error) {
        // Only "reject" throws here, for a gap or an overlap.
        if (!(error instanceof RangeError)) throw error;
        rejected = error.message;
    }

    return {
        tzdata: TIME_ZONE_DATA_VERSION,
        zone,
        zones: supportedTimeZones().length,
        now: {
            text: formatInTimeZone(at, zone, "dd/MM/yyyy HH:mm:ss"),
            likeToLocaleStringEnUs: formatInTimeZone(at, zone, "M/d/yyyy, h:mm:ss a"),
            weekday: parts.weekday,
            offsetMinutes: timeZoneOffsetMinutes(at, zone),
            parts,
        },
        startOfDay: { instant: new Date(startOfDay).toISOString(), text: formatInTimeZone(startOfDay, zone, "dd/MM/yyyy HH:mm") },
        wallClock: {
            kind: resolution.kind,
            earlier: new Date(resolution.earlier).toISOString(),
            later: new Date(resolution.later).toISOString(),
            disambiguation,
            instant: instant === null ? null : new Date(instant).toISOString(),
            text: instant === null ? null : formatInTimeZone(instant, zone, "dd/MM/yyyy HH:mm"),
            rejected,
        },
    };
};
