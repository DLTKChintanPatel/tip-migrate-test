// LINT_TAG 1E225E1C06B686615AF5A1CAF221B92B21F10E526CF428B9F9F72B4EE0A8B201
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SecurityGroupListResponseDTO extends BaseDTO {

    private List<AcSecurityGroupDTO> securityGroupList;

    public List<AcSecurityGroupDTO> getSecurityGroupList() {
        return securityGroupList;
    }

    public void setSecurityGroupList(List<AcSecurityGroupDTO> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }
}
