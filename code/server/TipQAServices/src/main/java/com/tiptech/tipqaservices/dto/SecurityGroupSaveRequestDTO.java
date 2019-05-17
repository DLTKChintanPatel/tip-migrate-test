// LINT_TAG E4CA5D52F41740E5A115BB20EB569EABDB346125F076BBE0AFB29DAD2427408E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import java.util.Objects;


public class SecurityGroupSaveRequestDTO {
    
    private AcSecurityGroupDTO securityGroup;
    private boolean isNewSecurityGroup;

    public AcSecurityGroupDTO getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(AcSecurityGroupDTO securityGroup) {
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
