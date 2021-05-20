// LINT_TAG B07918D755EDC4BDD1AD53B0C5B19D0BE4B4DA5F674AA53F9EA00C04CF2A880E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FmeTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {
    private FmeTypeApprGroupRelDTO fmeTypeApprGroupRelRecord;

    public FmeTypeApprGroupRelDTO getFmeTypeApprGroupRelRecord() {
        return fmeTypeApprGroupRelRecord;
    }

    public void setFmeTypeApprGroupRelRecord(FmeTypeApprGroupRelDTO fmeTypeApprGroupRelRecord) {
        this.fmeTypeApprGroupRelRecord = fmeTypeApprGroupRelRecord;
    }
}
