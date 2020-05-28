// LINT_TAG FBCEC95406630278F4DF87B58298F0443FAD84176F8DDAAA9E271421A6B99890
package com.tiptech.tipqadatamodel.dto;


public class RefreshSendAndCompleteResponseAndBUDTO extends BaseRequestDTO {

    private String sendCompleteInspectionEnabled;
    private BusinessUnitDTO businessUnitObj;

    public RefreshSendAndCompleteResponseAndBUDTO() {
        super();
    }

    public String getSendCompleteInspectionEnabled() {
        return sendCompleteInspectionEnabled;
    }

    public void setSendCompleteInspectionEnabled(String sendCompleteInspectionEnabled) {
        this.sendCompleteInspectionEnabled = sendCompleteInspectionEnabled;
    }

    public BusinessUnitDTO getBusinessUnitObj() {
        return businessUnitObj;
    }

    public void setBusinessUnitObj(BusinessUnitDTO businessUnitObj) {
        this.businessUnitObj = businessUnitObj;
    }
}
