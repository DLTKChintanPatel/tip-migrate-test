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
     * TFS 2639221 — fix false "original and re-inspections" block on valid IP re-inspections
     * (Set-based overlap/non-overlap partition in InspectionService.duplicateReinspection).
     * Remove after GA.
     */
    public static final String IP_REINSPECTION_OVERLAP_FIX = "com.deltek.tip.ip.2639221";

}
