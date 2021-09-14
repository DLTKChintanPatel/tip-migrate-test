// LINT_TAG F019FC53C00C218DEB9E3130B275BA00A5CC1B5AE5E5BCDD3E8B4E57AA479A65
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class CmChangePriority extends DomainBase {
     private long CmChangePriorityPk;
     private String changePriority;
     private String changePriorityDesc;
     private String businessUnit;
     @JsonProperty("RStatus")
     private String RStatus;
     private String revisedBy;
     @JsonSerialize(using=UTCDateSerializer.class)
     @JsonDeserialize(using=UTCDateDeserializer.class)
     private Date dateRevised;

    public CmChangePriority() {
    }

    public long getCmChangePriorityPk() {
        return CmChangePriorityPk;
    }

    public void setCmChangePriorityPk(long cmChangePriorityPk) {
        CmChangePriorityPk = cmChangePriorityPk;
    }

    public String getChangePriority() {
        return changePriority;
    }

    public void setChangePriority(String changePriority) {
        this.changePriority = changePriority;
    }

    public String getChangePriorityDesc() {
        return changePriorityDesc;
    }

    public void setChangePriorityDesc(String changePriorityDesc) {
        this.changePriorityDesc = changePriorityDesc;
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


