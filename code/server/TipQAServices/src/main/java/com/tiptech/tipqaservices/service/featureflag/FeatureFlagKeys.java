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
    public static final String RESEND_FAILED_EMAIL_ISSUE = "com.deltek.tip.ac.2700729";
    public static final String SHOP_DATA_LABEL_MISSING_SEGMENTS_FIX = "com.deltek.tip.ac.2403085";

    /** TFS 2635208 — Mechanical Life Warning Minutes & Shelf Life Warning Days on the TCM Inventory Master screen. */
    public static final String TCM_INV_MASTER_LIFE_WARNING_FIELDS = "com.deltek.tip.tcm.2635208";

    /** TFS 2640113 — GT check-in bulk-apply asset status to all selected rows. Remove after GA. */
    public static final String GT_2640113 = "com.deltek.tip.gt.2640113";

}
