// LINT_TAG 3A0C9665CD8AA49DE439635DA6F39B5EA8AABD711A2A06CB491D166DC2651047
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GRouteOperationStepsDetailsDTO;
import java.util.List;

public class GetRouteOperationStepsForMassUpdateResponseDTO extends BaseDTO {

    private List<GRouteOperationStepsDetailsDTO> routeOperationStepList;

    public GetRouteOperationStepsForMassUpdateResponseDTO() {
    }

    public List<GRouteOperationStepsDetailsDTO> getRouteOperationStepList() {
        return routeOperationStepList;
    }

    public void setRouteOperationStepList(List<GRouteOperationStepsDetailsDTO> routeOperationStepList) {
        this.routeOperationStepList = routeOperationStepList;
    }
}
