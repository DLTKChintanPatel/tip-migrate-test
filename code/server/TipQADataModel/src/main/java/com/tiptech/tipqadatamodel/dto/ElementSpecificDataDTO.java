// LINT_TAG 446919FE8386C0D7F8F60C62397F4ADA3A842E5E5476B63CE0AB509432A3DF27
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
