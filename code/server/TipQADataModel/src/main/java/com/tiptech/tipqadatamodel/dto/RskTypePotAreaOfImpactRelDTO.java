// LINT_TAG 785532668AB7C55E8912BC5C644A2DC4AD30A899064ED7558753BE59F4C37729
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;
import org.springframework.beans.BeanUtils;

public class RskTypePotAreaOfImpactRelDTO extends BaseDTO {
    private long rskTypePotAreaOfImpactPk;
    private String rskType;
    private String potentialAreasOfImpactName;
    private String businessUnit;
    private String origBusinessUnit;

    public RskTypePotAreaOfImpactRelDTO() {

    }
    
    public RskTypePotAreaOfImpactRelDTO(RskTypePotAreaOfImpact rskTypePotAreaOfImpact) {
        BeanUtils.copyProperties(rskTypePotAreaOfImpact, this);
    }

    public long getRskTypePotAreaOfImpactPk() {
        return rskTypePotAreaOfImpactPk;
    }

    public void setRskTypePotAreaOfImpactPk(long rskTypePotAreaOfImpactPk) {
        this.rskTypePotAreaOfImpactPk = rskTypePotAreaOfImpactPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }

    public String getPotentialAreasOfImpactName() {
        return potentialAreasOfImpactName;
    }

    public void setPotentialAreasOfImpactName(String potentialAreasOfImpactName) {
        this.potentialAreasOfImpactName = potentialAreasOfImpactName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}
