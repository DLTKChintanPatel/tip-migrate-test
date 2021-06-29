// LINT_TAG A172809E72E283F857B0DB553DD7D2013A6F81A61432F398687AB1260320371
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskTypePotentialAreasOfImpact;

public class RskTypePotentialAreasOfImpactUpdateSaveRequestDTO extends BaseRequestDTO {
    private RskTypePotentialAreasOfImpactRelDTO rskTypePotentialAreasOfImpactRelRecord;

    public RskTypePotentialAreasOfImpactRelDTO getRskTypePotentialAreasOfImpactRelRecord() {
        return rskTypePotentialAreasOfImpactRelRecord;
    }

    public void setRskTypePotentialAreasOfImpactRelRecord(RskTypePotentialAreasOfImpactRelDTO rskTypePotentialAreasOfImpactRelRecord) {
        this.rskTypePotentialAreasOfImpactRelRecord = rskTypePotentialAreasOfImpactRelRecord;
    }
}
