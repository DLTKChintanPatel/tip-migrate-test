// LINT_TAG 3E04EF18F435F8E5EC0A304EBA832CDEECE873D51E641B28B90E725B077229D7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultDTO;
import java.util.List;

public class GetWorkOrderOperationStepsForMassUpdateResponseDTO extends BaseDTO{
    private List<WoOpStepResultDTO> workOrderOperationStepList;

    public GetWorkOrderOperationStepsForMassUpdateResponseDTO() {
    }

    public List<WoOpStepResultDTO> getWorkOrderOperationStepList() {
        return workOrderOperationStepList;
    }

    public void setWorkOrderOperationStepList(List<WoOpStepResultDTO> workOrderOperationStepList) {
        this.workOrderOperationStepList = workOrderOperationStepList;
    }
    
}
