// LINT_TAG 6C43F5A3AF34BAAB6097811793A2D230400761A3F9AF79EC1693F0B3AC4E996

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormGWorkOrderOperationStepsDTO;
import java.util.List;


public class GetGWorkOrderOperationStepsListResponseDTO extends BaseDTO{
    private List<FindFormGWorkOrderOperationStepsDTO> operationCodeList;

    public List<FindFormGWorkOrderOperationStepsDTO> getOperationCodeList() {
        return operationCodeList;
    }

    public void setOperationCodeList(List<FindFormGWorkOrderOperationStepsDTO> operationCodeList) {
        this.operationCodeList = operationCodeList;
    }
}
