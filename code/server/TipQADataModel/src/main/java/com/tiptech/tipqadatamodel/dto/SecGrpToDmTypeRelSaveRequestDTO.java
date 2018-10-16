// LINT_TAG 8B434E90503A24B7172FD6D14BE15C3F6457E8B8040513D993F481761E68D706
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToDmType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author rs
 */
public class SecGrpToDmTypeRelSaveRequestDTO {
    
    private String securityGroup;
    private String businessUnit;
    private List<GSecToDmType> secGrpToDmTypeRelList;
    private boolean isDeleting;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<GSecToDmType> getSecGrpToDmTypeRelList() {
        return secGrpToDmTypeRelList;
    }

    public void setSecGrpToDmTypeRelList(List<GSecToDmType> secGrpToDmTypeRelList) {
        this.secGrpToDmTypeRelList = secGrpToDmTypeRelList;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (StringHelper.isNullorEmpty(businessUnit) && StringHelper.isNullorEmpty(getSecurityGroup())) {
            String message = "Security Group to NC Type relation save request expects a value for the following : \nReceived the values"
                    + ":\nsecurityGroup : " + getSecurityGroup()
                    + ":\nbusinessUnit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
