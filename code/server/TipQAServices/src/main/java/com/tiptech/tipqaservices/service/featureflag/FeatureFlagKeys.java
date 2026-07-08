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
     * TFS 2686480 — populate +/-/+- tolerance values on the RI Criteria tab during Initiate/Preview.
     * Gates the service-layer copy in ReceivingInspectionService; the shared InspectionPlanDTO column-
     * mapping correction is applied unconditionally (datamodel layer has no FeatureFlagService).
     * Remove after GA.
     */
    public static final String RI_CRITERIA_TOLERANCE_ON_INITIATE = "com.deltek.tip.ri.2686480";
    public static final String SHOP_DATA_LABEL_MISSING_SEGMENTS_FIX = "com.deltek.tip.ac.2403085";

    /** TFS 2635208 — Mechanical Life Warning Minutes & Shelf Life Warning Days on the TCM Inventory Master screen. */
    public static final String TCM_INV_MASTER_LIFE_WARNING_FIELDS = "com.deltek.tip.tcm.2635208";

}
