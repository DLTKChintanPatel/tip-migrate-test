
package com.tiptech.tipqaservices.dto;


public class CauseCodeSubsetDTO {
    private String businessUnit;
    private String causeCode;
    private String causeLongDesc;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getCauseLongDesc() {
        return causeLongDesc;
    }

    public void setCauseLongDesc(String causeLongDesc) {
        this.causeLongDesc = causeLongDesc;
    }
}
