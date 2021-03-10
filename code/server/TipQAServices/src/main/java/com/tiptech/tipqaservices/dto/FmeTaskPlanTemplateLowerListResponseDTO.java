// LINT_TAG 6C93976B03FAF9573E98B826058FA52AD47A9FBE99A6BB71893276FFDB5008CA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanTemplateLowerDetailsDTO;

import java.util.List;

public class FmeTaskPlanTemplateLowerListResponseDTO extends BaseRequestDTO {
    private List<FmeTaskPlanTemplateLowerDetailsDTO> lowerTemplateList;
    private boolean isNew;
    private boolean isDeleting;
    private boolean isDuplicate;
    private String appliesTo;

    public List<FmeTaskPlanTemplateLowerDetailsDTO> getLowerTemplateList() {
        return lowerTemplateList;
    }

    public void setLowerTemplateList(List<FmeTaskPlanTemplateLowerDetailsDTO> lowerTemplateList) {
        this.lowerTemplateList = lowerTemplateList;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean aNew) {
        isNew = aNew;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean deleting) {
        isDeleting = deleting;
    }

    public boolean isIsDuplicate() {
        return isDuplicate;
    }

    public void setIsDuplicate(boolean duplicate) {
        isDuplicate = duplicate;
    }

    public String getAppliesTo() {
        return appliesTo;
    }

    public void setAppliesTo(String appliesTo) {
        this.appliesTo = appliesTo;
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
