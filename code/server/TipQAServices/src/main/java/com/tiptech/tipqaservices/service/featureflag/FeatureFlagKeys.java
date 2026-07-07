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
     * TFS 2618951 — show Defect Location as "code - description" in the NC Discrepancy screen
     * (frontend key mirror: FeatureFlagKeys.NC_DEFECT_LOCATION_CODE_DESC). Remove after GA.
     */
    public static final String NC_DEFECT_LOCATION_CODE_DESC = "com.deltek.tip.nc.2618951";

}
