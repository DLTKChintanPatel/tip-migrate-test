// LINT_TAG 9FB040F129CC269BCAFAFD0DD4B4C09766F7EFF2157AB21D8D1875401D99FDB7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetSpecificInstructiosForPlanRequestDTO extends BaseRequestDTO{
    private long planNumber;
    private long planRevision;
    private boolean excludePlanZeroInstructions;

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

    public boolean isExcludePlanZeroInstructions() {
        return excludePlanZeroInstructions;
    }

    public void setExcludePlanZeroInstructions(boolean excludePlanZeroInstructions) {
        this.excludePlanZeroInstructions = excludePlanZeroInstructions;
    }
}
