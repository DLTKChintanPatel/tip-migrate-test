// LINT_TAG FE90960924C2AB8E51CB1205553183F79371DA476BB1CDA54D3D3B29B9B668BB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ManufacturingPlanAuditTrailRequestDTO extends BaseRequestDTO {
    private long planNumber; 
    private long planRevision;

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }
}
