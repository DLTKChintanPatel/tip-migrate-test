// LINT_TAG 392DDFEA25E2032E59BFB580AB95C5705D1959B96CC1D63E35DA452F8B19B9D
package com.tiptech.tipqadatamodel.dto;

public class TCMWORelationsRequestDTO extends BaseRequestDTO {
    
    private String parentIdentifier;

    public String getParentIdentifier() {
        return parentIdentifier;
    }

    public void setParentIdentifier(String parentIdentifier) {
        this.parentIdentifier = parentIdentifier;
    }
}
