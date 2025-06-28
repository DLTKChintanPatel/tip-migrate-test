// LINT_TAG BE152E8F67EF2D4B1A05956D4B965FAE2DF2E7D8309D5D8106C37218DF53A07E
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GtMasterDeleteReactiveDTO extends BaseDTO {
    private List<String> toolNums;
    private String businessUnit;
    private boolean isDeleting;
    private boolean isReactivating;

    public List<String> getToolNums() {
        return toolNums;
    }

    public void setToolNums(List<String> toolNums) {
        this.toolNums = toolNums;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public boolean isIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean isReactivating) {
        this.isReactivating = isReactivating;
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
