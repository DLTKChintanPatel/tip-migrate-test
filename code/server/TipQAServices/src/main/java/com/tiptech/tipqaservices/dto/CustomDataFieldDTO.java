// LINT_TAG CCCC234EBBCAE9527A91AA806FB6251B3A9A9F9790B62FC1A4DA855697C60FE6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class CustomDataFieldDTO {
    
    private String elementId;
    private String displayName;

    public CustomDataFieldDTO() {
    }

    public CustomDataFieldDTO(String elementId, String displayName) {
        this.elementId = elementId;
        this.displayName = displayName;
    }

    public String getElementId() {
        return elementId;
    }

    public void setElementId(String elementId) {
        this.elementId = elementId;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }

}
