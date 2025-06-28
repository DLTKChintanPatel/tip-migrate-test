// LINT_TAG 2F4F522547BEA9E22D69C23C86C9E71B1696D2BFB7846D41FB62CD9A5B1C18A2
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
    private String businessUnit;
    private boolean usingChildren;
    private Boolean queryLbu = false;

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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
