// LINT_TAG 708C79691AAA6641C9519471B1F242205DDAC8BDE039CDD01231462C42634B1B
package com.tiptech.tipqadatamodel.domain;
// Generated Oct 27, 2015 7:59:27 AM by Hibernate Tools 4.3.1

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;


public class CmChangeClassification extends DomainBase {
     private long CmChangeClassificationPk;
     private String changeClassification;
     private String changeClassificationDesc;
     private String businessUnit;
     @JsonProperty("RStatus")
     private String RStatus;
     private String revisedBy;
     @JsonSerialize(using=JsonDateDetailedSerializer.class)
     @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
     private Date dateRevised;

    public CmChangeClassification() {
    }

    public long getCmChangeClassificationPk() {
        return CmChangeClassificationPk;
    }

    public void setCmChangeClassificationPk(long cmChangeClassificationPk) {
        CmChangeClassificationPk = cmChangeClassificationPk;
    }

    public String getChangeClassification() {
        return changeClassification;
    }

    public void setChangeClassification(String changeClassification) {
        this.changeClassification = changeClassification;
    }

    public String getChangeClassificationDesc() {
        return changeClassificationDesc;
    }

    public void setChangeClassificationDesc(String changeClassificationDesc) {
        this.changeClassificationDesc = changeClassificationDesc;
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


