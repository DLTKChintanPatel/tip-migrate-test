// LINT_TAG 9D030E3B8599E7BEE607FF268C24F5DA34A0221540CB288C39A1135AD238004C
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;

public class PotentialAreasOfImpactSaveUpdateRequestDTO extends BaseRequestDTO {
    private RskPotAreaOfImpact rskPotAreaOfImpact;

    public RskPotAreaOfImpact getRskPotAreaOfImpact() {
        return rskPotAreaOfImpact;
    }

    public void setRskPotAreaOfImpact(RskPotAreaOfImpact rskPotAreaOfImpact) {
        this.rskPotAreaOfImpact = rskPotAreaOfImpact;
    }
}
