// LINT_TAG 48CB188C9F8138A7C06D12AE6486B7EE2892357C030C25D7B502A00FE060E56E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GTaskPlanTemplateLowerDetailsDTO;
import java.util.List;

public class GTaskPlanTemplateLowerListResponseDTO extends BaseDTO{
    private List<GTaskPlanTemplateLowerDetailsDTO> lowerTemplateList;
    private boolean isNew;
    private boolean isDeleting;
    private boolean isDuplicate;
    private boolean multipleInsert;
    private String businessUnit;
    private String templateText;
    private boolean templateTextUpdated;
    private String appliesTo;

    public GTaskPlanTemplateLowerListResponseDTO() {
    }

    public List<GTaskPlanTemplateLowerDetailsDTO> getLowerTemplateList() {
        return lowerTemplateList;
    }

    public void setLowerTemplateList(List<GTaskPlanTemplateLowerDetailsDTO> lowerTemplateList) {
        this.lowerTemplateList = lowerTemplateList;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isMultipleInsert() {
        return multipleInsert;
    }

    public void setMultipleInsert(boolean multipleInsert) {
        this.multipleInsert = multipleInsert;
    }

    public String getTemplateText() {
        return templateText;
    }

    public void setTemplateText(String templateText) {
        this.templateText = templateText;
    }

    public boolean isTemplateTextUpdated() {
        return templateTextUpdated;
    }

    public void setTemplateTextUpdated(boolean templateTextUpdated) {
        this.templateTextUpdated = templateTextUpdated;
    }

    public boolean isIsDuplicate() {
        return isDuplicate;
    }

    public void setIsDuplicate(boolean isDuplicate) {
        this.isDuplicate = isDuplicate;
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
