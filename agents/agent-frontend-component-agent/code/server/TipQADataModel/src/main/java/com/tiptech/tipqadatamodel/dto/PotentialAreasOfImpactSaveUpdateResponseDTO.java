// LINT_TAG D483EF0A9EDEFA9B13A86A55F72753CCDDB3EA013184AF70671F2BEFCBDCB6BF
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;

public class PotentialAreasOfImpactSaveUpdateResponseDTO  extends BaseDTO {
    private RskPotAreaOfImpact rskPotAreaOfImpact;

    public RskPotAreaOfImpact getRskPotAreaOfImpact() {
        return rskPotAreaOfImpact;
    }

    public void setRskPotAreaOfImpact(RskPotAreaOfImpact rskPotAreaOfImpact) {
        this.rskPotAreaOfImpact = rskPotAreaOfImpact;
    }
}
