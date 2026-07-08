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
     * TFS 2569696 — carry isSerialNumberTraceable on traceable elements built in the IP → NC flow
     * (frontend key mirror: FeatureFlagKeys.IP_NC_SERIAL_TRACEABLE). Remove after GA.
     */
    public static final String IP_NC_SERIAL_TRACEABLE = "com.deltek.tip.ip.2569696";

}
