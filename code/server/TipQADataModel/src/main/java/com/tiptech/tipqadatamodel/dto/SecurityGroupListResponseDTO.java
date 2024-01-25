// LINT_TAG 5239832607FEDCF0874FC690F1A5DB098AC1D61A99AC3F36E392292367C1632E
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
