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

    /** Bug 2298887 - Copy Mfg Plan Steps performance: per-copy caching of the plan-zero clone
     *  lookup + deterministic concatenation order. When off, the original per-step behavior is used. */
    public static final String COPY_MFG_PLAN_STEPS_PERF = "com.deltek.tip.ManufacturingPlan.2298887";

}
