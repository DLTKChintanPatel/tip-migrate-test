// LINT_TAG 46B3A2DB5C069F19ED9ADDB90394F4D4581D5831FCDD9190C78F0FC22F0A9C4B
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "FME_TYPE_RPT_TYPE_REL")
public class FmeTypeRptTypeRel extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "FME_TYPE_RPT_TYPE_REL_PK")
    private long fmeTypeRptTypeRelPk;
    @Column(name = "FME_TYPE", nullable = false, length = 2)
    private String fmeType;
    @Column(name = "FME_RPT_TYPE", nullable = false, length = 20)
    private String fmeRptType;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
    private String origBusinessUnit;

    public long getFmeTypeRptTypeRelPk() {
        return fmeTypeRptTypeRelPk;
    }

    public void setFmeTypeRptTypeRelPk(long fmeTypeRptTypeRelPk) {
        this.fmeTypeRptTypeRelPk = fmeTypeRptTypeRelPk;
    }

    public String getFmeType() {
        return fmeType;
    }

    public void setFmeType(String fmeType) {
        this.fmeType = fmeType;
    }

    public String getFmeRptType() {
        return fmeRptType;
    }

    public void setFmeRptType(String fmeRptType) {
        this.fmeRptType = fmeRptType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getParentRecordBusinessUnitKey() {
        return fmeType + '-' + businessUnit;
    }
}