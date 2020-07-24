// LINT_TAG BA612C3F20AF37BCB58336810FD833516A1912AC87E46706C38880A42EF5EF30
package com.tiptech.tipqadatamodel.dto;

public class ElementSpecificDataDTO extends BaseDTO {
    private long elementId;
    private String isRequired;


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
}
