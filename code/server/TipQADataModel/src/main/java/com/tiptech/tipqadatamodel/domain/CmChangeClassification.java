// LINT_TAG 29118BA1B67D3406EDE3EE8FF6930DA2CD5924EEAB77EAB8090323AAD7724945
package com.tiptech.tipqadatamodel.domain;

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


