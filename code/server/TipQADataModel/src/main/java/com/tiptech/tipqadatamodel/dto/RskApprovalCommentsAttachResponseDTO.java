// LINT_TAG B39B6779C5F74771122B104E6D568410A7BE9B5DEFDFD5C3BA679A3072ED2773
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskRecord;

public class RskApprovalCommentsAttachResponseDTO extends BaseDTO {
    private RskRecord rskRecord;

    public RskRecord getRskRecord() {
        return rskRecord;
    }

    public void setRskRecord(RskRecord rskRecord) {
        this.rskRecord = rskRecord;
    }
}
