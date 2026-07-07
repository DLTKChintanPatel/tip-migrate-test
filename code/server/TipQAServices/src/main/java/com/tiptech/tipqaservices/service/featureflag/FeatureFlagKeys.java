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
    // TFS 2642523 — TCM Inventory Master inactive-record guards (reactivate confirm prompt + disable New on inactive).
    public static final String TCM_INV_MASTER_INACTIVE_GUARDS = "com.deltek.tip.tcm.2642523";

}
