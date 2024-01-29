package com.tiptech.cleandbtool.dto;

public class ItemMaster {
    private String partNumber;
    private String businessUnit;

    public ItemMaster(String partNumber, String businessUnit){
        this.partNumber = partNumber;
        this.businessUnit = businessUnit;

    }

    public String getPartNumber() {
        return this.partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}

