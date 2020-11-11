// LINT_TAG 6074C9D470B3982C5403828C351C6D405952BE688E8D50FBC5065B26B857907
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
