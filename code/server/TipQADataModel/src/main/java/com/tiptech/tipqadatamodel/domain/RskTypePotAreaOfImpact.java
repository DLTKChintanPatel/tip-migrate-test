// LINT_TAG 5649597D11BD879867844EF9C6FFCE2372ACD9EFEF5B1DE238E7173C02B4E96D
package com.tiptech.tipqadatamodel.domain;


public class RskTypePotAreaOfImpact extends DomainBase {
    private long rskTypePotAreaOfImpactPk;
    private String rskType;
    private String potentialAreasOfImpactName;
    private String businessUnit;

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