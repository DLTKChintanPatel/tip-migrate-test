// LINT_TAG 77925FA7E11B91BAB39EDCE0EBC8C7E557EDAE9FF2D2EC2FAFC67AC681205F90
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToCaType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author rs
 */
public class SecGrpToCaTypeRelSaveRequestDTO {
    
    private String securityGroup;
    private String businessUnit;
    private List<GSecToCaType> secGrpToCaTypeRelList;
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

    public List<GSecToCaType> getSecGrpToCaTypeRelList() {
        return secGrpToCaTypeRelList;
    }

    public void setSecGrpToCaTypeRelList(List<GSecToCaType> secGrpToCaTypeRelList) {
        this.secGrpToCaTypeRelList = secGrpToCaTypeRelList;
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
