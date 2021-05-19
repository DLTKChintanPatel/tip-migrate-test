// LINT_TAG CD60C7104C2AC2F98282756F9EDED2BCF35252E0AD0BF58F94EF6407C148C6B0
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeRecord;

public class FmeApprovalCommentsAttachResponseDTO extends BaseDTO {
    private FmeRecord fmeRecord;

    public FmeRecord getFmeRecord() {
        return fmeRecord;
    }

    public void setFmeRecord(FmeRecord fmeRecord) {
        this.fmeRecord = fmeRecord;
    }
}
