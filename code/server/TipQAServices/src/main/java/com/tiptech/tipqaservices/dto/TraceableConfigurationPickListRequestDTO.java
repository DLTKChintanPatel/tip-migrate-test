//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

public class TraceableConfigurationPickListRequestDTO extends UserLoginResponseDTO {

    private String workOrder;
    private String partNumber;
    private String serialNumber;
    private String lotCode;
    private String componentBomConfigID;
    private boolean validateLotCode;

    public boolean isValidateLotCode() {
        return validateLotCode;
    }

    public void setValidateLotCode(boolean validateLotCode) {
        this.validateLotCode = validateLotCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getComponentBomConfigID() {
        return componentBomConfigID;
    }

    public void setComponentBomConfigID(String componentBomConfigID) {
        this.componentBomConfigID = componentBomConfigID;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Traceable Configuration Pick List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
