// LINT_TAG F24EAD1E8AAAA0F33F23DB8F624DF8D5F2ED004F3CAE7A540B8DA03D4F3F1F0B

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormGWorkOrderOperationStepsDTO;
import java.util.ArrayList;
import java.util.List;


public class GetGWorkOrderOperationStepsListResponseDTO extends BaseDTO {
    
    private List<FindFormGWorkOrderOperationStepsDTO> operationCodeList;
    private Long workOrderHoldStepOrder;
    private Long workOrderHoldStepOrderSub;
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

    public Long getWorkOrderHoldStepOrder() {
        return workOrderHoldStepOrder;
    }

    public void setWorkOrderHoldStepOrder(Long workOrderHoldStepOrder) {
        this.workOrderHoldStepOrder = workOrderHoldStepOrder;
    }

    public Long getWorkOrderHoldStepOrderSub() {
        return workOrderHoldStepOrderSub;
    }

    public void setWorkOrderHoldStepOrderSub(Long workOrderHoldStepOrderSub) {
        this.workOrderHoldStepOrderSub = workOrderHoldStepOrderSub;
    }
}
