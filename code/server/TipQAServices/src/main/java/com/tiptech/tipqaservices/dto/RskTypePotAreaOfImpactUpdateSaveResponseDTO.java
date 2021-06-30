// LINT_TAG 3207A09472CC76D5AFBA36B53FE4AFF0D946585BE0D58024ED48EE878D54F9F9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactRelDTO;

public class RskTypePotAreaOfImpactUpdateSaveResponseDTO extends BaseDTO {
    private RskTypePotAreaOfImpactRelDTO rskTypePotAreaOfImpactRelRecord;

    public RskTypePotAreaOfImpactRelDTO getRskTypePotAreaOfImpactRelRecord() {
        return rskTypePotAreaOfImpactRelRecord;
    }

    public void setRskTypePotAreaOfImpactRelRecord(RskTypePotAreaOfImpactRelDTO rskTypePotAreaOfImpactRelRecord) {
        this.rskTypePotAreaOfImpactRelRecord = rskTypePotAreaOfImpactRelRecord;
    }
}
