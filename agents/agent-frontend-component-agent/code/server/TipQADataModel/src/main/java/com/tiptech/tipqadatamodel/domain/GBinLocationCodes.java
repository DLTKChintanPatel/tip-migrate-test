// LINT_TAG DC2B3E04AECAF56EE3E7D858F7ECF121FFF8E3820B9432A2C27EF4A4EAD51504
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;


import java.util.Date;

public class GBinLocationCodes extends DomainBase {
    private long gBinLocationCodesPk;
    private String binLocationCode;
    private String binLocationCodeDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;
    private String fieldName;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;

    public GBinLocationCodes() {
        
    }
    
    public long getgBinLocationCodesPk() {
        return gBinLocationCodesPk;
    }

    public void setgBinLocationCodesPk(long gBinLocationCodesPk) {
        this.gBinLocationCodesPk = gBinLocationCodesPk;
    }

    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
    }

    public String getBinLocationCodeDesc() {
        return binLocationCodeDesc;
    }

    public void setBinLocationCodeDesc(String binLocationCodeDesc) {
        this.binLocationCodeDesc = binLocationCodeDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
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
