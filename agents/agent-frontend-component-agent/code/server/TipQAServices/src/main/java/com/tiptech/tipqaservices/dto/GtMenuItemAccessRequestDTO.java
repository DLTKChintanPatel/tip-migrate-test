// LINT_TAG 2B2E93B3B68C748C19361AD8EF7E192905551C1957FF478539E6827247CB4E3B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.List;


public class GtMenuItemAccessRequestDTO {

    private String businessUnit;
    private List<Long> gtsnGroup;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<Long> getGtsnGroup() {
        return gtsnGroup;
    }

    public void setGtsnGroup(List<Long> gtsnGroup) {
        this.gtsnGroup = gtsnGroup;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()+
                   "\nGTSN List Size: " + getGtsnGroup().size();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
