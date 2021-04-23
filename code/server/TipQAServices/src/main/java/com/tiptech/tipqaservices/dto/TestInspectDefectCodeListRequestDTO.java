// LINT_TAG 8E1B7A0E5B6510A311CF38387BB7E68A200FF96B2A52ECB117FE5338A55BF1EF
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;

public class TestInspectDefectCodeListRequestDTO extends BaseDTO {
    private SnSetupDTO snSetup;
    private String businessUnit;
    private String operationCode;
    private String masterBusinessUnit;
    private Long GOperationHistPk;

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

    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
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
