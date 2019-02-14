// LINT_TAG C2AA6736F651102F825BC9F90830292774CCA09ACDD9C5D33E7C965178F1489E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class GTaskPlanTemplateUpperResponseDTO extends BaseDTO {

    private GTaskPlanTemplateUpper taskTemplate;
    private boolean isNew;
    private String businessUnit;

    public GTaskPlanTemplateUpperResponseDTO() {
    }

    public GTaskPlanTemplateUpper getTaskTemplate() {
        return taskTemplate;
    }

    public void setTaskTemplate(GTaskPlanTemplateUpper taskTemplate) {
        this.taskTemplate = taskTemplate;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
