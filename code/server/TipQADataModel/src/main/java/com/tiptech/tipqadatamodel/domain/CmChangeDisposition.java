// LINT_TAG FB8BCEA2DE2225415CE6273480D8D331AACAB29D7C17902F2721C572FEF3C763
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "CM_CHANGE_DISPOSITION")
public class CmChangeDisposition extends DomainBase {
     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "CM_CHANGE_DISPOSITION_PK")
     private long CmChangeDispositionPk;
     @Column(name = "CHANGE_DISPOSITION", nullable = false, length = 20)
     private String changeDisposition;
     @Column(name = "CHANGE_DISPOSITION_DESC", length = 255)
     private String changeDispositionDesc;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @JsonProperty("RStatus")
     @Column(name = "R_STATUS", nullable = false, length = 1)
     private String RStatus;
     @Column(name = "REVISED_BY", length = 8)
     private String revisedBy;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     @Column(name = "DATE_REVISED", length = 7)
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

