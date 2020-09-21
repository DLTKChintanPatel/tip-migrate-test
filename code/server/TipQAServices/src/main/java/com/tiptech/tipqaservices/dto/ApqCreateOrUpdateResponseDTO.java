// LINT_TAG 9892F0161C72FE88F8DB28B453921AD341374D59BCA1258A655C1E5968B4CF29
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqCreateOrUpdateResponseDTO extends BaseDTO {
    private ApqRecord apqRecord;

    public ApqRecord getApqRecord() {
        return apqRecord;
    }

    public void setApqRecord(ApqRecord apqRecord) {
        this.apqRecord = apqRecord;
    }
}
