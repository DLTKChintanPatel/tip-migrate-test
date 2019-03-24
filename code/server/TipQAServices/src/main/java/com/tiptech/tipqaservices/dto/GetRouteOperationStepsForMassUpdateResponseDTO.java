// LINT_TAG 67BDF3FD66630C658DEF58A8786B1514009A17C3C8DD241B16F9AE5E2CECB964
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
