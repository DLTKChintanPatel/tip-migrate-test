// LINT_TAG EBC8B7CF2962631132221C9A86A6924B7859116D5313A0446BEFD4421FFAD5AF
package com.tiptech.tipqaservices.dto;

import java.util.ArrayList;
import java.util.List;

public class ValidatePermissionToDeleteResponseDTO extends ValidateApprovedGrpResponseDTO{
    
    private List<String> missingApprovalGroupList = new ArrayList<>();

    public List<String> getMissingApprovalGroupList() {
        return missingApprovalGroupList;
    }

    public void setMissingApprovalGroupList(List<String> missingApprovalGroupList) {
        this.missingApprovalGroupList = missingApprovalGroupList;
    }
}
