/**
 * Unit 3 formative marking contract normalisation.
 * Bridges catalogue React blocks to hosted Supabase stable keys.
 */
import type { ActivityBlockDocument } from "@learning-platform/ui";
import { WEEK_HOST_ACTIVITY_IDS } from "./catalogue/week-activities";

export type FormativeKeyMap = {
  catalogueVersionFor: (activityKey: string) => string;
  hardcodedCatalogueVersion?: (activityKey: string) => string;
  packageVersionFor?: (activityKey: string) => string;
  isClassicHostActivity?: (activityKey: string) => boolean;
  knownHistoricalVersionsFor?: (activityKey: string, currentVersion: string) => string[];
  normaliseQuestionKey: (questionId: string, activityKey: string) => string;
  normaliseActivityVersion: (version: string, activityKey: string) => string;
  normaliseOptionId: (value: string, activityKey: string) => string;
  isFormativeClassificationOptionActivity?: (activityKey: string) => boolean;
  normaliseFormativeClassificationResponse?: (
    activityKey: string,
    responseType: string,
    payload: unknown
  ) => { response_type: string; response_payload: unknown } | null;
};

/** @deprecated Prefer FormativeKeyMap */
type KeyMap = FormativeKeyMap;

declare global {
  interface Window {
    Unit3ActivityKeyMap?: FormativeKeyMap;
  }
}

const CLASSIC_HOST_KEYS = new Set(
  Object.values(WEEK_HOST_ACTIVITY_IDS).flat()
);

export function isClassicHostActivityKey(activityKey: string): boolean {
  return CLASSIC_HOST_KEYS.has(String(activityKey || "").trim().toLowerCase());
}

let mapperPromise: Promise<KeyMap> | null = null;

async function loadMapper(): Promise<KeyMap> {
  if (typeof window !== "undefined" && window.Unit3ActivityKeyMap) {
    return window.Unit3ActivityKeyMap;
  }
  await import("../js/core/question-key-aliases.js");
  await import("../js/core/activity-key-map.js");
  if (!window.Unit3ActivityKeyMap) {
    throw new Error("Unit3ActivityKeyMap failed to initialise");
  }
  return window.Unit3ActivityKeyMap;
}

export function ensureFormativeMapper(): Promise<KeyMap> {
  if (!mapperPromise) mapperPromise = loadMapper();
  return mapperPromise;
}

export function localQuestionId(block: ActivityBlockDocument): string {
  const content = block.content || {};
  const hosted = String(content.questionId || block.id || "").trim();
  const source = String((content as { sourceQuestionId?: string }).sourceQuestionId || "").trim();
  if (source) return source;
  const colon = hosted.indexOf(":");
  if (colon >= 0) return hosted.slice(colon + 1);
  return hosted;
}

/**
 * Week 1 and Week 8+ catalogue activities publish package-scoped question keys
 * such as `week8-session1-retrieval:s1r1`. Legacy Weeks 2–7 still use short
 * uppercase catalogue keys (for example `S1R1`, `MW-Q1`).
 */
export function usesPackageScopedQuestionKeys(activityKey: string): boolean {
  const activity = String(activityKey || "").trim().toLowerCase();
  if (!activity) return false;
  if (activity.startsWith("u3-w01-")) return true;
  const weekMatch = /^week(\d+)-/.exec(activity);
  if (!weekMatch) return false;
  return Number(weekMatch[1]) >= 8;
}

function packageScopedQuestionId(activityKey: string, questionId: string): string {
  const activity = String(activityKey || "").trim().toLowerCase();
  const raw = String(questionId || "").trim();
  if (!activity || !raw) return raw;
  if (raw.toLowerCase().startsWith(`${activity}:`)) return raw;
  const colon = raw.lastIndexOf(":");
  const suffix = (colon >= 0 ? raw.slice(colon + 1) : raw).trim().toLowerCase();
  return suffix ? `${activity}:${suffix}` : raw;
}

export function resolveFormativeActivityVersion(
  mapper: KeyMap,
  activityKey: string,
  packageVersion: string
): string {
  const activity = String(activityKey || "").trim().toLowerCase();
  const published = String(packageVersion || "").trim();
  // React catalogue Check must use the activity document version. Do not remap
  // u3-w01-* onto the legacy GAS catalogue at 1.2.0, and do not invent 0.1.0.
  if (activity.startsWith("u3-w01-")) {
    return /^\d+\.\d+\.\d+/.test(published) ? published : "";
  }
  // Other catalogue activities keep the published package version too.
  // Do not remap week2-session1-retrieval 1.0.0 onto classic map 1.1.0.
  if (/^\d+\.\d+\.\d+/.test(published) && !isClassicHostActivityKey(activity)) {
    return published;
  }
  return mapper.catalogueVersionFor(activityKey)
    || mapper.normaliseActivityVersion(packageVersion, activityKey)
    || packageVersion;
}

export function resolveFormativeQuestionId(
  mapper: KeyMap,
  activityKey: string,
  block: ActivityBlockDocument
): string {
  const hosted = String(block.content?.questionId || block.id || "").trim();
  if (usesPackageScopedQuestionKeys(activityKey)) {
    return packageScopedQuestionId(activityKey, hosted || localQuestionId(block));
  }
  return mapper.normaliseQuestionKey(localQuestionId(block), activityKey);
}

export function patchBlockForFormativeMarking(
  mapper: KeyMap,
  activityKey: string,
  block: ActivityBlockDocument
): ActivityBlockDocument {
  const canonical = resolveFormativeQuestionId(mapper, activityKey, block);
  if (!canonical || canonical === String(block.content?.questionId || "").trim()) {
    return block;
  }
  return {
    ...block,
    content: {
      ...block.content,
      questionId: canonical
    }
  };
}

export function resolveFormativeRpcQuestionId(
  mapper: KeyMap,
  activityKey: string,
  questionId: string
): string {
  const raw = String(questionId || "").trim();
  if (!raw) return raw;
  // Package-scoped identities (Week 1, Week 8+) must reach the server unchanged.
  // Stripping to an uppercase suffix such as S1R1 collides with Week 7 catalogue
  // keys and raises QUESTION_WRONG_ACTIVITY_VERSION.
  if (usesPackageScopedQuestionKeys(activityKey)) {
    return packageScopedQuestionId(activityKey, raw);
  }
  const colon = raw.lastIndexOf(":");
  if (colon >= 0) {
    const suffix = raw.slice(colon + 1);
    if (suffix) {
      return mapper.normaliseQuestionKey(suffix, activityKey);
    }
  }
  return mapper.normaliseQuestionKey(raw, activityKey);
}

export type FormativeContractInput = {
  activityKey: string;
  activityVersion: string;
  responses: ReadonlyArray<{
    question_id: string;
    response_type: string;
    response_payload: unknown;
  }>;
};

export type FormativeContractResult = {
  activityKey: string;
  activityVersion: string;
  responses: Array<{
    question_id: string;
    response_type: string;
    response_payload: unknown;
  }>;
};

/**
 * Canonicalise single-choice optionId only. Does not map categoryId or other fields.
 */
export function canonicaliseFormativeResponsePayload(
  mapper: KeyMap,
  activityKey: string,
  responseType: string,
  payload: unknown
): unknown {
  if (responseType !== "single-choice") return payload;
  const activity = String(activityKey || "").trim().toLowerCase();
  if (activity.startsWith("u3-w01-")) return payload;
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return payload;
  const record = payload as Record<string, unknown>;
  const raw = typeof record.optionId === "string" ? record.optionId.trim() : "";
  if (!raw) return payload;
  const canonical = mapper.normaliseOptionId(raw, activityKey);
  if (canonical === raw) return payload;
  return { ...record, optionId: canonical };
}

/**
 * Activity-scoped classification → hosted single-choice optionId.
 * Only the three proven Batch-B classification/single-choice drift activities.
 */
export function canonicaliseFormativeClassificationResponse(
  mapper: KeyMap,
  activityKey: string,
  responseType: string,
  payload: unknown
): { response_type: string; response_payload: unknown } {
  const unchanged = { response_type: responseType, response_payload: payload };
  if (typeof mapper.normaliseFormativeClassificationResponse !== "function") {
    return unchanged;
  }
  const mapped = mapper.normaliseFormativeClassificationResponse(
    activityKey,
    responseType,
    payload
  );
  if (!mapped || mapped.response_type !== "single-choice") return unchanged;
  return {
    response_type: mapped.response_type,
    response_payload: canonicaliseFormativeResponsePayload(
      mapper,
      activityKey,
      mapped.response_type,
      mapped.response_payload
    )
  };
}

export function createUnit3FormativeContractResolver(
  mapperLoader: () => Promise<KeyMap> = ensureFormativeMapper
) {
  return async function resolveFormativeContract(
    input: FormativeContractInput
  ): Promise<FormativeContractResult> {
    const mapper = await mapperLoader();
    return {
      activityKey: input.activityKey,
      activityVersion: resolveFormativeActivityVersion(
        mapper,
        input.activityKey,
        input.activityVersion
      ),
      responses: input.responses.map((item) => {
        const classified = canonicaliseFormativeClassificationResponse(
          mapper,
          input.activityKey,
          item.response_type,
          item.response_payload
        );
        return {
          ...item,
          question_id: resolveFormativeRpcQuestionId(
            mapper,
            input.activityKey,
            item.question_id
          ),
          response_type: classified.response_type,
          response_payload: classified.response_type === item.response_type
            ? canonicaliseFormativeResponsePayload(
              mapper,
              input.activityKey,
              item.response_type,
              item.response_payload
            )
            : classified.response_payload
        };
      })
    };
  };
}
