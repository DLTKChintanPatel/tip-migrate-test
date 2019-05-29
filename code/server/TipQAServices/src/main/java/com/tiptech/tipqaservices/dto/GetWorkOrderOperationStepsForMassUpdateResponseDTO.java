// LINT_TAG F808A191C137D8568564F3ACE68ABB366A26C35C82A092D38F857F2280AB2F70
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
