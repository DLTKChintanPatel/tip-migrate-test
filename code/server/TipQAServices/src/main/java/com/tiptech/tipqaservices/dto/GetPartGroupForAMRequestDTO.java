// LINT_TAG 494DBBFCB8C61A80CA861125A03D5D0F0296B23C910AA109A2E3B60712EC4E7D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class GetPartGroupForAMRequestDTO{
    private String partGroup;
    private String description;
    private boolean usingChildren;

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
    
     public boolean isUsingChildren() {
        return usingChildren;
    }

    public void setUsingChildren(boolean usingChildren) {
        this.usingChildren = usingChildren;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
//        if (this.getPartGroup() == null) {
//            String message = "Get Part Group for AM request expects a value for the following : \nReceived the values :\nPart Group : " + getPartGroup();
//            throw new IllegalArgumentException(message);
//        } 
        result = true;
        
        return result;
    }    
}
