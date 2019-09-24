// LINT_TAG 11116E59708B97F0A365A773B4196FB88614CEB1F931F1D92347733BCBD5651A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class WorkinstructionListForWorkOrderRequestDTO extends BaseRequestDTO {

    private String workOrder;
    private Long planNumber;
    private Long planRevision;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
    }
    
    
}
