// LINT_TAG 18A949EC8D458CE98E06D2BAC2E468C0493870D4B18663C314B3F041B0F4618
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GSamplePlansExt;

import java.util.List;

public class GSamplePlanMigrationDTO {
    GSamplePlans gSamplePlans;
    GSamplePlansExt gSamplePlansExt;
    List<GAqlSampleMigrationDTO> gAqlSampleMigrationDTOList;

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

    public List<GAqlSampleMigrationDTO> getgAqlSampleMigrationDTOList() {
        return gAqlSampleMigrationDTOList;
    }

    public void setgAqlSampleMigrationDTOList(List<GAqlSampleMigrationDTO> gAqlSampleMigrationDTOList) {
        this.gAqlSampleMigrationDTOList = gAqlSampleMigrationDTOList;
    }
}
