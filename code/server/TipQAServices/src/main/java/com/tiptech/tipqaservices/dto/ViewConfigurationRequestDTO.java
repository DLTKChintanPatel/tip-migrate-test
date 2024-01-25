//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

public class ViewConfigurationRequestDTO {

    private String businessUnit;
    private String partNumber;
    private String serialNumber;
    private String workOrder;
    private Boolean includeNCs;
    private String ulLotCode;
    private Boolean isSerialised;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Boolean getIncludeNCs() {
        return includeNCs;
    }

    public void setIncludeNCs(Boolean includeNCs) {
        this.includeNCs = includeNCs;
    }

    public String getUlLotCode() {
        return ulLotCode;
    }

    public void setUlLotCode(String ulLotCode) {
        this.ulLotCode = ulLotCode;
    }

    public Boolean getIsSerialised() {
        return isSerialised;
    }

    public void setIsSerialised(Boolean isSerialised) {
        this.isSerialised = isSerialised;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "View Configuration request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
