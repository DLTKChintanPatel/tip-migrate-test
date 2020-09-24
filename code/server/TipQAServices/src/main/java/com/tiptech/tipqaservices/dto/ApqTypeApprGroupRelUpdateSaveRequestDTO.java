// LINT_TAG 1BC0284CBF347240BB25CC75988D44BD3FB1C9C0C44F5F6A356AAF9415220467
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {
    private ApqTypeApprGroupRelDTO apqTypeApprGroupRelRecord;

    public ApqTypeApprGroupRelDTO getApqTypeApprGroupRelRecord() {
        return apqTypeApprGroupRelRecord;
    }

    public void setApqTypeApprGroupRelRecord(ApqTypeApprGroupRelDTO apqTypeApprGroupRelRecord) {
        this.apqTypeApprGroupRelRecord = apqTypeApprGroupRelRecord;
    }
}
