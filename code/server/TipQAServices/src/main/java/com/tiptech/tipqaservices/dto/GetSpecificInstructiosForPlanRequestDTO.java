// LINT_TAG 517E8195D475DF3E8A0FF4EC685FFFC20CBFD0B91F62B995BF0089F42BF51CF1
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
