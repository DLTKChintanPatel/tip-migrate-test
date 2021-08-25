// LINT_TAG 53F1AC6F5A380458BF85EA3F55BDF782199BEC8DC67C7F7C0798C466BB04ABBF
package com.tiptech.tipqadatamodel.domain;
// Generated Oct 27, 2015 7:59:27 AM by Hibernate Tools 4.3.1

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;


public class CmChangeDisposition extends DomainBase {
     private long CmChangeDispositionPk;
     private String changeDisposition;
     private String changeDispositionDesc;
     private String businessUnit;
     @JsonProperty("RStatus")
     private String RStatus;
     private String revisedBy;
     @JsonSerialize(using=JsonDateDetailedSerializer.class)
     @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
     private Date dateRevised;

    public CmChangeDisposition() {
    }

    public long getCmChangeDispositionPk() {
        return CmChangeDispositionPk;
    }

    public void setCmChangeDispositionPk(long cmChangeDispositionPk) {
        CmChangeDispositionPk = cmChangeDispositionPk;
    }

    public String getChangeDisposition() {
        return changeDisposition;
    }

    public void setChangeDisposition(String changeDisposition) {
        this.changeDisposition = changeDisposition;
    }

    public String getChangeDispositionDesc() {
        return changeDispositionDesc;
    }

    public void setChangeDispositionDesc(String changeDispositionDesc) {
        this.changeDispositionDesc = changeDispositionDesc;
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


