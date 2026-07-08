/**
 * Central registry of feature-flag keys used by the TIP Angular client.
 *
 * This is the frontend mirror of the backend FeatureFlagKeys.java — the key STRING is
 * the shared contract and must match exactly in SST, FeatureFlagKeys.java, and here.
 * Reference these constants instead of raw strings (autocomplete, no typos, one place
 * to find/retire UI flags).
 *
 * Naming: com.deltek.tip.<ModuleName>.<TFSID>
 */
export const FeatureFlagKeys = {
  //example
  NEW_FEATURE_1: 'com.deltek.tip.sample.123456',

  // TFS 2671218 — preserve lot traceability/status on RI Criteria->Results nav and enforce
  // traceability on completion.
  RI_LOT_TRACE_PRESERVE_ON_NAV: 'com.deltek.tip.ri.2671218',

} as const;
