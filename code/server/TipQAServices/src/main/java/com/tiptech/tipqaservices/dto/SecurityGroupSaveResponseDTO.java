// LINT_TAG ADB6E68243A792F097DADC1260F4012E0BEDDEC6C1F6B9E205D9AE51E457C475
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SecurityGroupSaveResponseDTO extends BaseDTO{
    
    private AcSecurityGroup acSecurityGroup;

    public AcSecurityGroup getAcSecurityGroup() {
        return acSecurityGroup;
    }

    public void setAcSecurityGroup(AcSecurityGroup acSecurityGroup) {
        this.acSecurityGroup = acSecurityGroup;
    }


}
