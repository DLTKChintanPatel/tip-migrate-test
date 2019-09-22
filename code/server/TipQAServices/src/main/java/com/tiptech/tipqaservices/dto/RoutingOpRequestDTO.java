// LINT_TAG 90F95518E948F1D9DD3A56DD5B68D50A68B16D4D22419AD5C26C56063678BA2C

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

