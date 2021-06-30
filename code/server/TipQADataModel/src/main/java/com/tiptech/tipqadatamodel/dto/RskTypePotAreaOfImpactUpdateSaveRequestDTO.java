// LINT_TAG A172809E72E283F857B0DB553DD7D2013A6F81A61432F398687AB1260320371
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;

public class RskTypePotAreaOfImpactUpdateSaveRequestDTO extends BaseRequestDTO {
    private RskTypePotAreaOfImpactRelDTO rskTypePotAreaOfImpactRelRecord;

    public RskTypePotAreaOfImpactRelDTO getRskTypePotAreaOfImpactRelRecord() {
        return rskTypePotAreaOfImpactRelRecord;
    }

    public void setRskTypePotAreaOfImpactRelRecord(RskTypePotAreaOfImpactRelDTO rskTypePotAreaOfImpactRelRecord) {
        this.rskTypePotAreaOfImpactRelRecord = rskTypePotAreaOfImpactRelRecord;
    }
}
