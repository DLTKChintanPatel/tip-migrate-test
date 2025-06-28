// LINT_TAG 3207A09472CC76D5AFBA36B53FE4AFF0D946585BE0D58024ED48EE878D54F9F9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqTypeTaskPlanTempRelUpdateSaveResponseDTO extends BaseDTO {
    private ApqTypeTaskPlanTempRelDTO apqTypeTaskPlanTempRelRecord;

    public ApqTypeTaskPlanTempRelDTO getApqTypeTaskPlanTempRelRecord() {
        return apqTypeTaskPlanTempRelRecord;
    }

    public void setApqTypeTaskPlanTempRelRecord(ApqTypeTaskPlanTempRelDTO apqTypeTaskPlanTempRelRecord) {
        this.apqTypeTaskPlanTempRelRecord = apqTypeTaskPlanTempRelRecord;
    }
}
