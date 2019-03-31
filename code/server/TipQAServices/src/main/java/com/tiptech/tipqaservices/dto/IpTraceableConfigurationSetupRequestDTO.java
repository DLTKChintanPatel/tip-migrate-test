// LINT_TAG 855E7D4B1E8F622828A489304258BD09123A23C514A3D2069073A9FEABE3346A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class IpTraceableConfigurationSetupRequestDTO extends BaseRequestDTO{
    private String securityGroup;

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }
}
