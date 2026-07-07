package com.tiptech.tipqaservices.service.featureflag;

/**
 * Central registry of feature-flag keys used by TIP.
 *
 */
public final class FeatureFlagKeys {

    private FeatureFlagKeys() {
    }
    //example
    public static final String NEW_FEATURE_1 = "com.deltek.tip.sample.123456";

    /**
     * TFS 2641094 — clear stale IP Inspect header/Result selection on SFE Step Order switch
     * (frontend key mirror: FeatureFlagKeys.IP_CLEAR_STALE_SELECTION_ON_STEP_SWITCH). Remove after GA.
     */
    public static final String IP_CLEAR_STALE_SELECTION_ON_STEP_SWITCH = "com.deltek.tip.ip.2641094";
    public static final String SHOP_DATA_LABEL_MISSING_SEGMENTS_FIX = "com.deltek.tip.ac.2403085";

}
