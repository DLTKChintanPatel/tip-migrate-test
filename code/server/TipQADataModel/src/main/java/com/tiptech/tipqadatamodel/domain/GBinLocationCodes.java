// LINT_TAG EEB5D36C8255DA3197E2C62884FF707DD780D1C1EB01A10DB10F8935C025B6AF
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class GBinLocationCodes implements java.io.Serializable {
    private long gBinLocationCodesPk;
    private String binLocationCode;
    private String binLocationCodeDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;
    private String fieldName;
    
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

}
