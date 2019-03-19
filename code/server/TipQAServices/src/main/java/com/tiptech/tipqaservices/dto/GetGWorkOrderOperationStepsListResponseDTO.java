// LINT_TAG A6C5FE62DD24A1D47F20732EDC96B826AAC8AC6DA8BCFAB132B3F12A41CCBAC6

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
