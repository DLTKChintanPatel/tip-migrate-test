package com.tiptech.tipqaservices.dto;


public class TraceableConfigurationLotHeatCodeRequestDTO {
    
    private String serialNumber;
    private String partNumber;
    private String masterBusinessUnit;
    private String businessUnit;
    private boolean validateLotCode;
    private String lotCode;
    private String heatCode;

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public boolean isValidateLotCode() {
        return validateLotCode;
    }

    public void setValidateLotCode(boolean validateLotCode) {
        this.validateLotCode = validateLotCode;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    


    
}
