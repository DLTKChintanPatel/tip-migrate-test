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
     * TFS 2555393 — Supplier Master grid: collapse duplicate supplier rows for BUs not managed by
     * site code (representative-site subquery in SupplierMasterDAO). Remove after GA.
     */
    public static final String SUPPLIER_MASTER_SITE_ROW_COLLAPSE = "com.deltek.tip.sm.2555393";

}
