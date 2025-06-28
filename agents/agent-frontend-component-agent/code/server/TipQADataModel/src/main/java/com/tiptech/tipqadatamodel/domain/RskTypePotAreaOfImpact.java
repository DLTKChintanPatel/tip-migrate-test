// LINT_TAG 4F429787DB3B3CD18EC1C0A2714B177CDDB81CB6D962BEAFF68491B0E319BF52
package com.tiptech.tipqadatamodel.domain;


public class RskTypePotAreaOfImpact extends DomainBase {
    private long rskTypePotAreaOfImpactPk;
    private String rskType;
    private String potentialAreasOfImpactName;
    private String businessUnit;
    private String origBusinessUnit;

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

    public String getParentRecordBusinessUnitKey() {
        return rskType + '-' + businessUnit;
    }
}