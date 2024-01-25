package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAqlSampleExt;

public class GAqlSampleMigrationDTO {
    GAqlSample gAqlSample;
    GAqlSampleExt gAqlSampleExt;

    public GAqlSample getgAqlSample() {
        return gAqlSample;
    }

    public void setgAqlSample(GAqlSample gAqlSample) {
        this.gAqlSample = gAqlSample;
    }

    public GAqlSampleExt getgAqlSampleExt() {
        return gAqlSampleExt;
    }

    public void setgAqlSampleExt(GAqlSampleExt gAqlSampleExt) {
        this.gAqlSampleExt = gAqlSampleExt;
    }
}
