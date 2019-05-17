// LINT_TAG 99719EB2E1F09D822254EF738232ABA1CF125A635580078111C25800493E7E9F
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
