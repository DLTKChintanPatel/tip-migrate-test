// LINT_TAG EBBD2442514BA6570ACBFDDA38C038A502B4635FECA8C60C261C5D86F74D5517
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
    private String origBusinessUnit;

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