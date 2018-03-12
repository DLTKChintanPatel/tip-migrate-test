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
public class GetAmPartGroupToCommonCritListRequestDTO {
    private String partGroup;
    private boolean activatedCriterias;
    private boolean getAllRecords;

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public boolean isActivatedCriterias() {
        return activatedCriterias;
    }

    public void setActivatedCriterias(boolean activatedCriterias) {
        this.activatedCriterias = activatedCriterias;
    }

    public boolean isGetAllRecords() {
        return getAllRecords;
    }

    public void setGetAllRecords(boolean getAllRecords) {
        this.getAllRecords = getAllRecords;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getPartGroup() == null) {
            String message = "Get AM Part Group to Common Crit List request expects a value for the following : \nReceived the values :\nPart Group : " + getPartGroup();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
