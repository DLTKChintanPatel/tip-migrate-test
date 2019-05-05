// LINT_TAG 24E2B2CF20E680108A88D3A5496A6A670CCBCC8F73B502620AD2B1357717F95D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetSpecificInstructiosForPlanRequestDTO extends BaseRequestDTO{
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
