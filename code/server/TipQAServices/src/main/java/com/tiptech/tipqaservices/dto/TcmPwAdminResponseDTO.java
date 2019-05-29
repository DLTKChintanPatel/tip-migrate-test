// LINT_TAG 806CF2286812CE38BCBECF047B6DE34393CF249791B3583AFA7D2C19AC0AE729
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
