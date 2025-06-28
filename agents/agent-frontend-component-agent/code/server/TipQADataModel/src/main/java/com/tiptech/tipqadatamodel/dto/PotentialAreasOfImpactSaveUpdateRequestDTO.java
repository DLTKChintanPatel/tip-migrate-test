// LINT_TAG 92B7920170A9BFCE23287114D88CA87DD39EE9E3B31E84FD3D7CC56BF07CA13B
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;

public class PotentialAreasOfImpactSaveUpdateRequestDTO extends BaseRequestDTO {
    private RskPotAreaOfImpact rskPotAreaOfImpact;
    private boolean reactivate;

    public RskPotAreaOfImpact getRskPotAreaOfImpact() {
        return rskPotAreaOfImpact;
    }

    public void setRskPotAreaOfImpact(RskPotAreaOfImpact rskPotAreaOfImpact) {
        this.rskPotAreaOfImpact = rskPotAreaOfImpact;
    }

    public boolean isReactivate() {
        return reactivate;
    }

    public void setReactivate(boolean reactivate) {
        this.reactivate = reactivate;
    }
}
