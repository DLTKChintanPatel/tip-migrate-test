// LINT_TAG 5EAAF08E3652C33EAD0873443637C3C8C4D71038017E5794376F6D1CBFFE6E0A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SecurityGroupFindFormResponseDTO extends BaseDTO{
    private List<AcSecurityGroupDTO> securityGroupList;

    public void setSecurityGroupList(List<AcSecurityGroupDTO> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }

    public List<AcSecurityGroupDTO> getSecurityGroupList() {
        return securityGroupList;
    }
}
