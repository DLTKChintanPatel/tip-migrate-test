// LINT_TAG 1FF48D02D48E90D783C88A1C57878A5A82D28EC4F4BD47B54913E9DEA6576351
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FmeTaskPlanTemplateUpperResponseDTO extends BaseDTO {

    private FmeTaskPlanTemplateUpper taskTemplate;
    private boolean isNew;
    private String businessUnit;

    public FmeTaskPlanTemplateUpperResponseDTO() {
    }

    public FmeTaskPlanTemplateUpper getTaskTemplate() {
        return taskTemplate;
    }

    public void setTaskTemplate(FmeTaskPlanTemplateUpper taskTemplate) {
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
