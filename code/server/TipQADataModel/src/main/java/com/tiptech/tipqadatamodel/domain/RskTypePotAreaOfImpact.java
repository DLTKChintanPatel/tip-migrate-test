// LINT_TAG 4F429787DB3B3CD18EC1C0A2714B177CDDB81CB6D962BEAFF68491B0E319BF52
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "RSK_TYPE_POT_AREA_OF_IMPACT")
public class RskTypePotAreaOfImpact extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RSK_TYPE_POT_AREA_OF_IMPACT_PK")
    private long rskTypePotAreaOfImpactPk;
    @Column(name = "RSK_TYPE", nullable = false, length = 2)
    private String rskType;
    @Column(name = "POTENTIAL_AREAS_OF_IMPACT_NAME", nullable = false, length = 50)
    private String potentialAreasOfImpactName;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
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