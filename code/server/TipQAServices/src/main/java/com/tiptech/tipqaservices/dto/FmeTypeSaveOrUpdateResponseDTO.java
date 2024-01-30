// LINT_TAG 4D85B4184775F9E2775B46414CA17E37432D12143404552ADD6297971FA16986
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FmeTypeSaveOrUpdateResponseDTO extends BaseDTO {
    private FmeType fmeType;

    public FmeType getFmeType() {
        return fmeType;
    }

    public void setFmeType(FmeType fmeType) {
        this.fmeType = fmeType;
    }
}
