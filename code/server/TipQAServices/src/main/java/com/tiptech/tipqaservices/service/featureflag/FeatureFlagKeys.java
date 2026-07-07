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

    /** TFS 2537816 — CA Aging / CA Process reports render delay time as "D days, H hrs, M min". Remove after GA. */
    public static final String CA_DELAY_TIME_FORMAT = "com.deltek.tip.ca.2537816";

}
