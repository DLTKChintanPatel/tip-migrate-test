// LINT_TAG 3A75B3A19FF830DDBD7A04431705FAEDA405C40FE49896513E103B6B2D29A5FA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {
    private ApqTypeApprGroupRelDTO apqTypeApprGroupRelRecord;

    public ApqTypeApprGroupRelDTO getApqTypeApprGroupRelRecord() {
        return apqTypeApprGroupRelRecord;
    }

    public void setApqTypeApprGroupRelRecord(ApqTypeApprGroupRelDTO apqTypeApprGroupRelRecord) {
        this.apqTypeApprGroupRelRecord = apqTypeApprGroupRelRecord;
    }
}
