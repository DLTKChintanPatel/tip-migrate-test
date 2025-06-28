// LINT_TAG 9A5280333D8A86DA0580CFB735CABEE7017337BB39CD775D7838F1FC4C3383FE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class GTaskPlanTemplateUpperResponseDTO extends BaseDTO {

    private GTaskPlanTemplateUpper taskTemplate;
    private boolean isNew;
    private String businessUnit;
    private boolean isReactivating;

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

    public boolean isIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean isReactivating) {
        this.isReactivating = isReactivating;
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
