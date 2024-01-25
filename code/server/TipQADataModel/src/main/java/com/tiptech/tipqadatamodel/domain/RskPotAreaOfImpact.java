// LINT_TAG 8DE24358093440F7B4DA5E263174B3E4BE31D728B4DEFF6B1AC2EDF5A6D6A9D0
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class RskPotAreaOfImpact extends DomainBase {
    private long rskPotAreaOfImpactPk;
    private String potAreaOfImpactName;
    private String businessUnit;
    @JsonProperty("RStatus")
    private String RStatus;
    private String revisedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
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