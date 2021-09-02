// LINT_TAG 4F6D59A369524DEDA1644DA933D064C8E1F4A8EA073B60D7EC2167C58F0AD58D
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;


public class CmChangePriority extends DomainBase {
     private long CmChangePriorityPk;
     private String changePriority;
     private String changePriorityDesc;
     private String businessUnit;
     @JsonProperty("RStatus")
     private String RStatus;
     private String revisedBy;
     @JsonSerialize(using=JsonDateDetailedSerializer.class)
     @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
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


