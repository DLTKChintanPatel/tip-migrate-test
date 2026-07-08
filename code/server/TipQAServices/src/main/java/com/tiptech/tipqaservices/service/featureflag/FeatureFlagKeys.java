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
     * TFS 2625740 — safe varchar→numeric convert for numeric filters on custom-data columns
     * physically stored as VARCHAR (ELEMENT_VALUE). Gates ShopFloorService flagging the column
     * with storedAsString=true. Remove after GA.
     */
    public static final String SFE_CUSTOM_DATA_NUMERIC_CONVERT = "com.deltek.tip.sfe.2625740";

}
