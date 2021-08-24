// LINT_TAG 89243BC87B9E521E1C9719B6125DF4A626464FAA42DAADEF4F7082B436707C2D
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class RskPotAreaOfImpact extends DomainBase {
    private long rskPotAreaOfImpactPk;
    private String potAreaOfImpactName;
    private String businessUnit;
    @JsonProperty("RStatus")
    private String RStatus;
    private String revisedBy;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateRevised;

    public RskPotAreaOfImpact() {
    }

    public RskPotAreaOfImpact(long rskPotAreaOfImpactPk, String potAreaOfImpactName, String businessUnit, String RStatus) {
        this.rskPotAreaOfImpactPk = rskPotAreaOfImpactPk;
        this.potAreaOfImpactName = potAreaOfImpactName;
        this.businessUnit = businessUnit;
        this.RStatus = RStatus;
    }

    public long getRskPotAreaOfImpactPk() {
        return rskPotAreaOfImpactPk;
    }

    public void setRskPotAreaOfImpactPk(long rskPotAreaOfImpactPk) {
        this.rskPotAreaOfImpactPk = rskPotAreaOfImpactPk;
    }

    public String getPotAreaOfImpactName() {
        return potAreaOfImpactName;
    }

    public void setPotAreaOfImpactName(String potAreaOfImpactName) {
        this.potAreaOfImpactName = potAreaOfImpactName;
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