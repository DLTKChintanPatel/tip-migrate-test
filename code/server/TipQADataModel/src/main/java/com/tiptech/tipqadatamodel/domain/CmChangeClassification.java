// LINT_TAG 668DA0B7C372501B30EF77740F7EDE9C23B1AA6CF4DC48A3B2881D5DF6D92FF1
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
@Table(name = "CM_CHANGE_CLASSIFICATION")
public class CmChangeClassification extends DomainBase {
     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "CM_CHANGE_CLASSIFICATION_PK")
     private long CmChangeClassificationPk;
     @Column(name = "CHANGE_CLASSIFICATION", nullable = false, length = 20)
     private String changeClassification;
     @Column(name = "CHANGE_CLASSIFICATION_DESC", length = 255)
     private String changeClassificationDesc;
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

