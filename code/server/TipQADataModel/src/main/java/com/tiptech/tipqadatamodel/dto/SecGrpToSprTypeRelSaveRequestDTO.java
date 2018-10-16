// LINT_TAG 989351C2A329FECE394F8630DAF08D8C1E54BFA9D3A4C24BEDD0CD546BC2BCDF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToSprType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author rs
 */
public class SecGrpToSprTypeRelSaveRequestDTO {
    
    private String securityGroup;
    private String businessUnit;
    private List<GSecToSprType> secGrpToSprTypeRelList;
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

    public List<GSecToSprType> getSecGrpToSprTypeRelList() {
        return secGrpToSprTypeRelList;
    }

    public void setSecGrpToSprTypeRelList(List<GSecToSprType> secGrpToSprTypeRelList) {
        this.secGrpToSprTypeRelList = secGrpToSprTypeRelList;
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
