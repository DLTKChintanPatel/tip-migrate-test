// LINT_TAG 2525ACACBA7D45581BCB6530FC8D3559AA5A34D5CAFF8ADEA51E3EDBBE47104F
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class ReprocessForAutomationReqDTO {

    private List<String> inspectionList;
    private String businessUnit;

    public List<String> getInspectionList() {
        return inspectionList;
    }

    public void setInspectionList(List<String> inspectionList) {
        this.inspectionList = inspectionList;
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
            String message = "Re-Process for Automation request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
