// LINT_TAG 1B501714A653CFB9481B92D8EC43B77789D103B4276B565E558011E46D863EE

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RoutingOpRequestDTO extends BaseRequestDTO {
    private Long planNumber;
    private Long planRevision;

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

