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
    public static final String RESEND_FAILED_EMAIL_ISSUE = "com.deltek.tip.ac.2700729";
    public static final String SHOP_DATA_LABEL_MISSING_SEGMENTS_FIX = "com.deltek.tip.ac.2403085";

    /** TFS 2635208 — Mechanical Life Warning Minutes & Shelf Life Warning Days on the TCM Inventory Master screen. */
    public static final String TCM_INV_MASTER_LIFE_WARNING_FIELDS = "com.deltek.tip.tcm.2635208";

    /** TFS 2640113 — GT check-in bulk-apply asset status to all selected rows. Remove after GA. */
    public static final String GT_2640113 = "com.deltek.tip.gt.2640113";

    /** TFS 2697162 — Child NC created from parent's failure chain saves with parent's NC type instead of required child type. Remove after GA. */
    public static final String NC_CHILD_NC_TYPE_FIX = "com.deltek.tip.nc.2697162";

}
