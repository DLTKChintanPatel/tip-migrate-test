// LINT_TAG B39B6779C5F74771122B104E6D568410A7BE9B5DEFDFD5C3BA679A3072ED2773
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqRecord;

public class ApqApprovalCommentsAttachResponseDTO extends BaseDTO {
    private ApqRecord apqRecord;

    public ApqRecord getApqRecord() {
        return apqRecord;
    }

    public void setApqRecord(ApqRecord apqRecord) {
        this.apqRecord = apqRecord;
    }
}
