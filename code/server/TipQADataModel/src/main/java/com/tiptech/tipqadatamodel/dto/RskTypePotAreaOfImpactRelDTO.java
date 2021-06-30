// LINT_TAG D15EFD97334FA4DDF9102919BE5C016CD06DB54D9BF86DFADCE51BBEF6A851D6
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class RskTypePotAreaOfImpactRelDTO extends BaseDTO {
    private long rskTypePotAreaOfImpactPk;
    private String rskType;
    private String potentialAreasOfImpactName;
    private String businessUnit;

    public RskTypePotAreaOfImpactRelDTO() {

    }

    public RskTypePotAreaOfImpactRelDTO(Object[] element) {
        int i = 0;
        this.rskType = (String) element[i++];
        this.potentialAreasOfImpactName = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.rskTypePotAreaOfImpactPk = (element[i] != null) ? ((BigDecimal) element[i]).longValue() : 0;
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
}
