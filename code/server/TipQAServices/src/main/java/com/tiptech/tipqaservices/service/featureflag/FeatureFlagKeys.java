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
     * TFS 2513281 — stream large DM / attachment uploads to the database instead of buffering
     * the whole file in JVM heap, and enforce the server-side MAX_ATTACHMENT_SIZE check.
     * When disabled, the upload path falls back to the prior in-memory byte[] behavior.
     * Remove after GA.
     */
    public static final String DM_STREAM_LARGE_UPLOADS = "com.deltek.tip.dm.2513281";

}
