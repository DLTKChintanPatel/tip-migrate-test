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

  /** TFS 2677044 — remove after GA. */
  DM_SKIP_DIRTY_ON_NO_VALUE_CHANGE: 'com.deltek.tip.dm.2677044',

  /** TFS 2642523 — TCM Inventory Master inactive-record guards (reactivate confirm prompt + disable New on inactive). Remove after GA. */
  TCM_INV_MASTER_INACTIVE_GUARDS: 'com.deltek.tip.tcm.2642523',

} as const;
