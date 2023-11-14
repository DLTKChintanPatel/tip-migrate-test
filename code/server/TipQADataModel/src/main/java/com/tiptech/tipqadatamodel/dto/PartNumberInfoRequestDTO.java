package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class PartNumberInfoRequestDTO {
    private List<String> partNumberList;
    private String businessUnit;

    public List<String> getPartNumberList() {
        return partNumberList;
    }

    public void setPartNumberList(List<String> partNumberList) {
        this.partNumberList = partNumberList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Find Part Number request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
