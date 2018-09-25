// LINT_TAG 5ABC6550C34B8CA010F0A48228442B00C1BBFBCC9F108A535D06C94EF9B4B9B8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSecurityGroupDTO;
import java.util.List;

public class LoginIdSecurityGroupListResponseDTO extends BaseDTO{
    List<LoginIdSecurityGroupDTO> securityGroupList;

    public LoginIdSecurityGroupListResponseDTO() {
    }

    public List<LoginIdSecurityGroupDTO> getSecurityGroupList() {
        return securityGroupList;
    }

    public void setSecurityGroupList(List<LoginIdSecurityGroupDTO> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }
    
}
