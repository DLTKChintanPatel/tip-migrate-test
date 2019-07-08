// LINT_TAG 158B8AA8257AEE1FC357C9A939901E6FC18330E39CD4D570A6997F08D84F80E8

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormGWorkOrderOperationStepsDTO;
import java.util.ArrayList;
import java.util.List;


public class GetGWorkOrderOperationStepsListResponseDTO extends BaseDTO {
    
    private List<FindFormGWorkOrderOperationStepsDTO> operationCodeList;

    public GetGWorkOrderOperationStepsListResponseDTO() {
        super();
        operationCodeList = new ArrayList<>();
    }
    public List<FindFormGWorkOrderOperationStepsDTO> getOperationCodeList() {
        return operationCodeList;
    }

    public void setOperationCodeList(List<FindFormGWorkOrderOperationStepsDTO> operationCodeList) {
        this.operationCodeList = operationCodeList;
    }
}
