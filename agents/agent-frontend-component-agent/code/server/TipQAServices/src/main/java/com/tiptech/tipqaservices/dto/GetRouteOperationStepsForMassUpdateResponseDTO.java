// LINT_TAG EC9A38C6DA4FC10C1A6A9D404E3437B0108BC837E9F18E974EB5D423AC8671C7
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
