// LINT_TAG 87EE49DC3DFBB638A169A7F1CBD6CE95B668CEEFCC9E94B3AD1812B0311DEE9A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetSummeryChagesForPlanRequestDTO extends BaseRequestDTO{
    private long planNumber;
    private long planRevision;

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }
}
