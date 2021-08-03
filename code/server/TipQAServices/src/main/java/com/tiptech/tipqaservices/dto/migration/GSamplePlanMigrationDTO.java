package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GSamplePlansExt;

public class GSamplePlanMigrationDTO {
    GSamplePlans gSamplePlans;
    GSamplePlansExt gSamplePlansExt;

    public GSamplePlans getgSamplePlans() {
        return gSamplePlans;
    }

    public void setgSamplePlans(GSamplePlans gSamplePlans) {
        this.gSamplePlans = gSamplePlans;
    }

    public GSamplePlansExt getgSamplePlansExt() {
        return gSamplePlansExt;
    }

    public void setgSamplePlansExt(GSamplePlansExt gSamplePlansExt) {
        this.gSamplePlansExt = gSamplePlansExt;
    }
}
