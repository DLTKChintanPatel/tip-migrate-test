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
     * TFS 2630672 — suppress spurious RI record-lock pop-up on the SFE dashboard by cleaning up RI
     * lock subscriptions on destroy (frontend key mirror: FeatureFlagKeys.RI_LOCK_CLEANUP_ON_DESTROY).
     * Remove after GA.
     */
    public static final String RI_LOCK_CLEANUP_ON_DESTROY = "com.deltek.tip.ri.2630672";

}
