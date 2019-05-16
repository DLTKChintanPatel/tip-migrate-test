// LINT_TAG 67299D3546AE3790136B3CBDD98CADAB958E3328994E78E0EAAEAFE57ABCFEFE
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
