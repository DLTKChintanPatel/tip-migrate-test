// LINT_TAG 3A75B3A19FF830DDBD7A04431705FAEDA405C40FE49896513E103B6B2D29A5FA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;

public class RskTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {
    private RskTypeApprGroupRelDTO rskTypeApprGroupRelRecord;

    public RskTypeApprGroupRelDTO getRskTypeApprGroupRelRecord() {
        return rskTypeApprGroupRelRecord;
    }

    public void setRskTypeApprGroupRelRecord(RskTypeApprGroupRelDTO rskTypeApprGroupRelRecord) {
        this.rskTypeApprGroupRelRecord = rskTypeApprGroupRelRecord;
    }
}
