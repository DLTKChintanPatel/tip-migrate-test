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
     * TFS 2661141 — guard against duplicate IP inspection record on rapid/double submit of Initiate
     * (frontend key mirror: FeatureFlagKeys.IP_DUPLICATE_INITIATE_GUARD). Remove after GA.
     */
    public static final String IP_DUPLICATE_INITIATE_GUARD = "com.deltek.tip.ip.2661141";

}
