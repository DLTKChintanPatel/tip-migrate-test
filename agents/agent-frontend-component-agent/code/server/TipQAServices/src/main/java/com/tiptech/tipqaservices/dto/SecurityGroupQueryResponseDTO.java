// LINT_TAG 549A384BB4E59C8F1640FDC73D63753B9E230E9BC1F434CC85F72E964B9272CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SecurityGroupQueryResponseDTO extends BaseDTO {
    
    private List<AcSecurityGroupDTO> securityGroupList;

    public List<AcSecurityGroupDTO> getSecurityGroupList() {
        return securityGroupList;
    }

    public void setSecurityGroupList(List<AcSecurityGroupDTO> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }
    
}
