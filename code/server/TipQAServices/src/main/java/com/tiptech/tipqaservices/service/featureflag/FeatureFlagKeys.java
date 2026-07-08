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
     * TFS 2671218 — preserve lot traceability/status on RI Criteria->Results navigation and enforce
     * part traceability on RI completion (frontend key mirror:
     * FeatureFlagKeys.RI_LOT_TRACE_PRESERVE_ON_NAV). Remove after GA.
     */
    public static final String RI_LOT_TRACE_PRESERVE_ON_NAV = "com.deltek.tip.ri.2671218";

}
