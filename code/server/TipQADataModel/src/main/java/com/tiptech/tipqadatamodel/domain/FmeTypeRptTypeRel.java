// LINT_TAG B4D5971E6202A4A64D945ADEC790193A680786067E5010A7EC5235DA208F9C74
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class FmeTypeRptTypeRel extends DomainBase {
    private long fmeTypeRptTypeRelPk;
    private String fmeType;
    private String fmeRptType;
    private String businessUnit;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String whoModified;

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
}