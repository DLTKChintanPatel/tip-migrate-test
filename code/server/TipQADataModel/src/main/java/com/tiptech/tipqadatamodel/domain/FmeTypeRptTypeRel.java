// LINT_TAG 46B3A2DB5C069F19ED9ADDB90394F4D4581D5831FCDD9190C78F0FC22F0A9C4B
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