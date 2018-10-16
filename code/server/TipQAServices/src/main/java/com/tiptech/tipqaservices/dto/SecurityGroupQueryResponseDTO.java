// LINT_TAG C674F0B06BD2B9985CB7468B78B88C4F4BE901A3E5E2CB56F5F208BD6C2D0579
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SecurityGroupQueryResponseDTO extends BaseDTO {
    
    private List<AcSecurityGroup> securityGroupList;

    public List<AcSecurityGroup> getSecurityGroupList() {
        return securityGroupList;
    }

    public void setSecurityGroupList(List<AcSecurityGroup> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }
    
}
