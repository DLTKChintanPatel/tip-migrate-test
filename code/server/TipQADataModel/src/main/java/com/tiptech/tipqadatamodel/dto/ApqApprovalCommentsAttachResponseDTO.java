// LINT_TAG 8AA495400002DBEFEE0BFB4A49E74688CD5B56AFC50F5A90489CCA3689C12957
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
