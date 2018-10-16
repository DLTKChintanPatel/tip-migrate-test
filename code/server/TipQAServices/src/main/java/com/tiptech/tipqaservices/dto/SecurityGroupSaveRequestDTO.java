// LINT_TAG F8DCA85B11DADEA08177FD17DBD4D1D27BFD30187C2896631798C58E55E32F6B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import java.util.Objects;


public class SecurityGroupSaveRequestDTO {
    
    private AcSecurityGroup securityGroup;
    private boolean isNewSecurityGroup;

    public AcSecurityGroup getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(AcSecurityGroup securityGroup) {
        this.securityGroup = securityGroup;
    }

    public boolean isIsNewSecurityGroup() {
        return isNewSecurityGroup;
    }

    public void setIsNewSecurityGroup(boolean isNewSecurityGroup) {
        this.isNewSecurityGroup = isNewSecurityGroup;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (Objects.isNull(getSecurityGroup())) {
            String message = "Security Group request expects a value for the following : \nReceived the values"
                    + ":\nsecurityGroupObject : " + securityGroup;
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
