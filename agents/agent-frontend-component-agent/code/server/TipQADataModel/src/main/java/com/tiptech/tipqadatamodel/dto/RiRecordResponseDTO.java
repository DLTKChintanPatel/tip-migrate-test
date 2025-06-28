// LINT_TAG 40E693E720C1E1B197B19E7E98982690AF1F4A9293008D2D2B45DE3018F7F220
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiRecord;

public class RiRecordResponseDTO extends BaseDTO {
    private RiRecord riRecord;

    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }
}
