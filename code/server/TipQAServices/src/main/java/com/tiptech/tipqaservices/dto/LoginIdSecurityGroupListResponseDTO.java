// LINT_TAG E50C96ABAEA64BD0C8AA85B30A7FB9C1828EEF50A9FCCEC3958E409DF0FCAB17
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
