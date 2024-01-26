// LINT_TAG E00A5367F8FEC3139591F73D0C1D64DCB81C55590EC51317826BF45727B46038

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RoutingOpRequestDTO extends BaseRequestDTO {
    private Long planNumber;
    private Long planRevision;

    public Long getPlanNumber() {
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
    }
}

