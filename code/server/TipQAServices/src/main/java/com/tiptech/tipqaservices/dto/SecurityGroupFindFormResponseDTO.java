// LINT_TAG FE372DF8AEFC34B1A7E8C411515B629EC33B1A6510FF3918AC3FB22E68BCB752
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SecurityGroupFindFormResponseDTO extends BaseDTO{
    private List<AcSecurityGroup> securityGroupList;

    public void setSecurityGroupList(List<AcSecurityGroup> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }

    public List<AcSecurityGroup> getSecurityGroupList() {
        return securityGroupList;
    }
}
