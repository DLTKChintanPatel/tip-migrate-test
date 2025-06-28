// LINT_TAG 2EEDA6C2E697D57ECDBB19983982F7B8F27C7A08FAC4C5C9D44AFC558A96F78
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
