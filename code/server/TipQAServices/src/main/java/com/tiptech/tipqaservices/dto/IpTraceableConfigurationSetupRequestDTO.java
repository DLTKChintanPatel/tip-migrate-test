// LINT_TAG DB52ED0940D9F8FC7DB2801AE39DD4E6080F283ADE0A8E04702DBDF5C5071F41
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
