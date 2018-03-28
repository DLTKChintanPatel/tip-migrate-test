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
public class GetPartGroupForAMRequestDTO {
    private String partGroup;
    private String description;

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
