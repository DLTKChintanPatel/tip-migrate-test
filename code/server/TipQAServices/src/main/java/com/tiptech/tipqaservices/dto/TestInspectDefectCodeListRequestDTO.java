// LINT_TAG CAE43C3CDC636FAA12E74D397EF8B9D43A04EB3F23B00165FD7D06F3943CBC43
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;

public class TestInspectDefectCodeListRequestDTO extends BaseDTO {
    private SnSetupDTO snSetup;
    private String businessUnit;
    private String operationCode;
    private String masterBusinessUnit;

    public SnSetupDTO getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetupDTO snSetup) {
        this.snSetup = snSetup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getMasterBusinessUnit() == null ) {
            String message = "Test Inspect Create Setup request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    +"\n Master Business Unit: "+ this.getMasterBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;
        return result;
    }

}
