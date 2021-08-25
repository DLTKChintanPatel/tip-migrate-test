// LINT_TAG 3C108B5D5451562342955D7244996CE25AB7FF9E7939607B754F79A040219361
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class FmeTypeCaTypeRel extends DomainBase {
    private long fmeTypeCaTypeRelPk;
    private String fmeType;
    private String caType;
    private String businessUnit;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String whoModified;

    public FmeTypeCaTypeRel() {
    }

    public long getFmeTypeCaTypeRelPk() {
        return fmeTypeCaTypeRelPk;
    }

    public void setFmeTypeCaTypeRelPk(long fmeTypeCaTypeRelPk) {
        this.fmeTypeCaTypeRelPk = fmeTypeCaTypeRelPk;
    }

    public String getFmeType() {
        return fmeType;
    }

    public void setFmeType(String fmeType) {
        this.fmeType = fmeType;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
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