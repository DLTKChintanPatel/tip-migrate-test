// LINT_TAG 4586BA9B8C78CCEB81D5BFAD131836F9F92214454E7CF01C2DD600513839AA51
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
