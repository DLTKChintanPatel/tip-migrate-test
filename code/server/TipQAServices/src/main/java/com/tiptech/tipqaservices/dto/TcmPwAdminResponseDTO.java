// LINT_TAG D67A9BBD2783E5D9505437292FD60CE2E6AF20A9960A5DB991019F8803ADFFA6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TcmPwAdminResponseDTO extends BaseRequestDTO{
    private TcmPwadmin tcmPwadmin;
    private String securityGroup;
    private String businessUnit;

    public TcmPwAdminResponseDTO() {
    }

    public TcmPwadmin getTcmPwadmin() {
        return tcmPwadmin;
    }

    public void setTcmPwadmin(TcmPwadmin tcmPwadmin) {
        this.tcmPwadmin = tcmPwadmin;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
