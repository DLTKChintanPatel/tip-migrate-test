// LINT_TAG 7499AD6F339234ED2D0FDABEBD4BD6FC5F606787D49650C046133FE40BE6379A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;


public class SecGrpToGtTypeRelSaveRequestDTO {
    
    private String securityGroup;
    private String businessUnit;
    private List<AcGtAccess> secGrpToGtTypeRelList;
    private boolean isDeleting;
    private List<String> securityGroupList;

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

    public List<AcGtAccess> getSecGrpToGtTypeRelList() {
        return secGrpToGtTypeRelList;
    }

    public void setSecGrpToGtTypeRelList(List<AcGtAccess> secGrpToGtTypeRelList) {
        this.secGrpToGtTypeRelList = secGrpToGtTypeRelList;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public List<String> getSecurityGroupList() {
        return securityGroupList;
    }

    public void setSecurityGroupList(List<String> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (StringHelper.isNullorEmpty(businessUnit) && StringHelper.isNullorEmpty(getSecurityGroup())) {
            String message = "Security Group to GT Type relation save request expects a value for the following : \nReceived the values"
                    + ":\nsecurityGroup : " + getSecurityGroup()
                    + ":\nbusinessUnit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
