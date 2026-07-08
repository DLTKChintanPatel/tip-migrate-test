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
     * TFS 2603931 — fix spurious NC record-lock pop-up on BU switch (frontend key mirror:
     * FeatureFlagKeys.NC_BU_SWITCH_LOCK_FIX). Remove after GA.
     */
    public static final String NC_BU_SWITCH_LOCK_FIX = "com.deltek.tip.nc.2603931";

}
