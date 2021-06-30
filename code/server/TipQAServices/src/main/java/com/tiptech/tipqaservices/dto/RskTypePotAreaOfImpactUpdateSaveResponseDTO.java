// LINT_TAG 442B257F94996CD64A86452117A53C38ECEA26F53B0A8A483B2F3B81E33719B0
package com.tiptech.tipqaservices.dto;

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
