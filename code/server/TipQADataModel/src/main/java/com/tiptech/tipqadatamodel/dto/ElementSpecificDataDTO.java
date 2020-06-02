// LINT_TAG 51E929EA6E083F1AB9626EEF911EFE1AD64E2C07AADF79644AE3DA29F12AA4D6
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
