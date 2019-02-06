/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class ReassignAuditRequestDTO {
    
    private long amsn;
    private String assignTo;
    
    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (isNull(this.getAmsn()) || (this.getAmsn() == 0)) {//if (this.getBusinessUnit() == null) {
            String message = "Reassign Audit request expects a value for the following : \nReceived the values :\nAMSN : " + getAmsn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "ReassignAuditRequestDTO{" + "amsn=" + amsn + ", assignTo=" + assignTo + '}';
    }
    
    
}
