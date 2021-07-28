// LINT_TAG 5649597D11BD879867844EF9C6FFCE2372ACD9EFEF5B1DE238E7173C02B4E96D
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class RskPotAreaOfImpact extends DomainBase {
    private long rskPotAreaOfImpactPk;
    private String potentialAreasOfImpactName;
    private String businessUnit;
    private String RStatus;
    private String revisedBy;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateRevised;

    public RskPotAreaOfImpact() {
    }

    public RskPotAreaOfImpact(long rskPotAreaOfImpactPk, String potentialAreasOfImpactName, String businessUnit, String RStatus) {
        this.rskPotAreaOfImpactPk = rskPotAreaOfImpactPk;
        this.potentialAreasOfImpactName = potentialAreasOfImpactName;
        this.businessUnit = businessUnit;
        this.RStatus = RStatus;
    }

    public long getRskPotAreaOfImpactPk() {
        return rskPotAreaOfImpactPk;
    }

    public void setRskPotAreaOfImpactPk(long rskPotAreaOfImpactPk) {
        this.rskPotAreaOfImpactPk = rskPotAreaOfImpactPk;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }
}