// LINT_TAG 6C05F3812ADD0239EA036923BB1475373F34EBC120A8B1A40BEEA453286FF729
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import java.util.List;

public class SecurityGroupListResponseDTO extends BaseDTO{
    private List<AcSecurityGroup> securityGroupList;

    public List<AcSecurityGroup> getSecurityGroupList() {
        return securityGroupList;
    }

    public void setSecurityGroupList(List<AcSecurityGroup> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }
}
