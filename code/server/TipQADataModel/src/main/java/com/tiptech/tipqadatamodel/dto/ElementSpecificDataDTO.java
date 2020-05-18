// LINT_TAG 1451E12321AB08008E8CB18DC43451976752A06367065E9E36B303ABAA9387F5
package com.tiptech.tipqadatamodel.dto;

public class ElementSpecificDataDTO extends BaseDTO {
    private long elementId;
    private String isRequired;
    private String elementSpecInputType;
    private String elementSpecInputValue;


    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

    public String getElementSpecInputType() {
        return elementSpecInputType;
    }

    public void setElementSpecInputType(String elementSpecInputType) {
        this.elementSpecInputType = elementSpecInputType;
    }

    public String getElementSpecInputValue() {
        return elementSpecInputValue;
    }

    public void setElementSpecInputValue(String elementSpecInputValue) {
        this.elementSpecInputValue = elementSpecInputValue;
    }
}
