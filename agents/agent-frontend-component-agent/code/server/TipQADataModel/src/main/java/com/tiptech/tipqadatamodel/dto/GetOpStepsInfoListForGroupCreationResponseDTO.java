// LINT_TAG E4D3F085F1423172D1CC5C1A034BB7AAAEE022FF4A953635B8274ABF613C1B09
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;

import java.util.List;

public class GetOpStepsInfoListForGroupCreationResponseDTO extends BaseDTO {
    private GOperation operationRecord;
    private List<OpCodeSpecificSerializedGroupCreateInfoDTO> stepsInfoList;
    
    public List<OpCodeSpecificSerializedGroupCreateInfoDTO> getStepsInfoList() {
        return stepsInfoList;
    }

    public void setStepsInfoList(List<OpCodeSpecificSerializedGroupCreateInfoDTO> stepsInfoList) {
        this.stepsInfoList = stepsInfoList;
    }
    public GOperation getOperationRecord() {
        return operationRecord;
    }

    public void setOperationRecord(GOperation operationRecord) {
        this.operationRecord = operationRecord;
    }

}
