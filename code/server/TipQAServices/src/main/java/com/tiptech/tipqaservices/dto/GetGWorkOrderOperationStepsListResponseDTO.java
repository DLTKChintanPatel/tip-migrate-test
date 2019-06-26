// LINT_TAG 48D1615891DF7E340FD1835EA7BA9604C30AFA995FD78CE52E8130610C3F9943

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
