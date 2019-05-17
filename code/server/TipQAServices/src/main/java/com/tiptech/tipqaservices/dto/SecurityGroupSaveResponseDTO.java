// LINT_TAG 32ECEFD44FD70A909FA385FD38C248457C67D4BF69D78C39EDD129EE6F3E076E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SecurityGroupSaveResponseDTO extends BaseDTO{
    
    private AcSecurityGroupDTO acSecurityGroup;

    public AcSecurityGroupDTO getAcSecurityGroup() {
        return acSecurityGroup;
    }

    public void setAcSecurityGroup(AcSecurityGroupDTO acSecurityGroup) {
        this.acSecurityGroup = acSecurityGroup;
    }


}
