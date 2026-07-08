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
    public static final String SHOP_DATA_LABEL_MISSING_SEGMENTS_FIX = "com.deltek.tip.ac.2403085";

    /** TFS 2700918 - TCM Transaction In/Out: cycle detection in work-order tree traversal. Remove after GA. */
    public static final String TCM_WO_CYCLE_DETECTION = "com.deltek.tip.tcm.2700918";

}
