// LINT_TAG D9E42386AD1B0B97E660734EA45DAA6DD9FF0CAABB7753EDCB203AD9410A0FC5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CmApprovalCommentsAttachResponseDTO extends BaseDTO {
    private CmRecord cmRecord;

    public CmRecord getCmRecord() {
        return cmRecord;
    }

    public void setCmRecord(CmRecord cmRecord) {
        this.cmRecord = cmRecord;
    }

}
