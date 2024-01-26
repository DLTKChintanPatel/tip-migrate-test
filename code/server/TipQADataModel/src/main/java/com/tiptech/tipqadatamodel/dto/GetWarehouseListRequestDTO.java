// LINT_TAG AA7FE7DB730BD22C4A7E662A3FFE8038A0D55E26E8FC83957FCB20DA659E2223
package com.tiptech.tipqadatamodel.dto;

public class GetWarehouseListRequestDTO {
    
    private String warehouse;
    private String location;
    private String country;
    private String reqBaanAutomation;
    private String autoCompleteReceiver;
    private String rStatus;
    private boolean includeChild;
    private String businessUnit;

    public GetWarehouseListRequestDTO() {
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getReqBaanAutomation() {
        return reqBaanAutomation;
    }

    public void setReqBaanAutomation(String reqBaanAutomation) {
        this.reqBaanAutomation = reqBaanAutomation;
    }

    public String getAutoCompleteReceiver() {
        return autoCompleteReceiver;
    }

    public void setAutoCompleteReceiver(String autoCompleteReceiver) {
        this.autoCompleteReceiver = autoCompleteReceiver;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public boolean isIncludeChild() {
        return includeChild;
    }

    public void setIncludeChild(boolean includeChild) {
        this.includeChild = includeChild;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
