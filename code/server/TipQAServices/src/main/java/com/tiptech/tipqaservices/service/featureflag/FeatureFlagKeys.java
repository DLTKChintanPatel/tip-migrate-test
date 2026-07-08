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

    /**
     * TFS 2709993 — render per-criteria Instruction Comments / Result Remarks in the IP inspection
     * printout by building rich-text content from the memo MTSNs. Remove after GA.
     */
    public static final String IP_REPORT_CRITERIA_COMMENTS = "com.deltek.tip.ip.2709993";

}
