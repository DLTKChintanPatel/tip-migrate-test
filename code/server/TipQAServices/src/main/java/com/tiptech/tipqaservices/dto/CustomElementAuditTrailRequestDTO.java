// LINT_TAG 27499889C0AA79B7A1687D675844B6597F2572DCAC1DA0341F89B008F2218BE4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

public class CustomElementAuditTrailRequestDTO {
    
    private long elementId;

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }
    
    public boolean validate() throws Exception {
        boolean result; 
        if (this.getElementId() == 0 ) {
            String message = "Data Segment audit trail request expects a value for the following : \nReceived the values :\nelementId : " + getElementId();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
    
}
