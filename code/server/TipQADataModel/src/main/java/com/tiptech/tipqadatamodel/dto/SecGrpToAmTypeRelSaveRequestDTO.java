// LINT_TAG A5679023C7C25B6E34D564C0E8D45063ABF7F36F0D79D5248B4D36E2F216378A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToAmType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author rs
 */
public class SecGrpToAmTypeRelSaveRequestDTO {
    
    private String securityGroup;
    private String businessUnit;
    private List<GSecToAmType> secGrpToAmTypeRelList;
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

    public List<GSecToAmType> getSecGrpToAmTypeRelList() {
        return secGrpToAmTypeRelList;
    }

    public void setSecGrpToAmTypeRelList(List<GSecToAmType> secGrpToAmTypeRelList) {
        this.secGrpToAmTypeRelList = secGrpToAmTypeRelList;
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
