//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

public class ViewConfigurationRequestDTO {
    private String businessUnit;
    private String partNumber;
    private String serialNumber;
    private String workOrder;
    private Boolean includeNCs;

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
}
