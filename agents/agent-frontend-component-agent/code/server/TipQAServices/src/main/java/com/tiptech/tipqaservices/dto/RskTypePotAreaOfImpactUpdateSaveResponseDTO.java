// LINT_TAG 61FE20F5568F4A4F252386715582FE2ADB267A2A07DFD568CE2CED27EF7E66EF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RskTypePotAreaOfImpactUpdateSaveResponseDTO extends BaseDTO {
    private RskTypePotAreaOfImpact rskTypePotAreaOfImpactRelRecord;

    public RskTypePotAreaOfImpact getRskTypePotAreaOfImpactRelRecord() {
        return rskTypePotAreaOfImpactRelRecord;
    }

    public void setRskTypePotAreaOfImpactRelRecord(RskTypePotAreaOfImpact rskTypePotAreaOfImpactRelRecord) {
        this.rskTypePotAreaOfImpactRelRecord = rskTypePotAreaOfImpactRelRecord;
    }
}
