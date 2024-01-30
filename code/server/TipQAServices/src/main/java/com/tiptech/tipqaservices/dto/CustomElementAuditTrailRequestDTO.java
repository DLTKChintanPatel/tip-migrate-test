// LINT_TAG 7A38D4ED4DBBC36132F4C20BD471E68BBF6D641861C0A0758FB6F643A0E9A913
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
