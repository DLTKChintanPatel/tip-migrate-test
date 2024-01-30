// LINT_TAG 6A922676621A1A46A84B33BD1B3204915A3D9639FC50C02C4529DA6F138735B0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {
    private FmeTypeApprGroupRelDTO fmeTypeApprGroupRelRecord;

    public FmeTypeApprGroupRelDTO getFmeTypeApprGroupRelRecord() {
        return fmeTypeApprGroupRelRecord;
    }

    public void setFmeTypeApprGroupRelRecord(FmeTypeApprGroupRelDTO fmeTypeApprGroupRelRecord) {
        this.fmeTypeApprGroupRelRecord = fmeTypeApprGroupRelRecord;
    }
}
