// LINT_TAG BEA59D974DDEE34BED84895F13259474B202DC4508ABC2709AA3FB7DE7D0B571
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
    private String businessUnit;
    private Boolean queryLbu = false;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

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
