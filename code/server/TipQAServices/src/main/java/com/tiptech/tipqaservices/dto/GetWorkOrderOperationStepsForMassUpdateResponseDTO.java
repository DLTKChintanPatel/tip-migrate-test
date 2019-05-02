// LINT_TAG 29031D29E58983E29F03F70A43F8ED77CB2506C91A15924D5A7915983ED1318F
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
