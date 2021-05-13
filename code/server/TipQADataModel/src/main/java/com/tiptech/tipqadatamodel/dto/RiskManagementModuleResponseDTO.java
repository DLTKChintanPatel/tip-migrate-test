// LINT_TAG CBD332E998D040134F08FD3746BFF5BD77F74209D4992A3CEC3CA4312A64C2EA
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskPwadmin;


public class RiskManagementModuleResponseDTO extends BaseDTO{
    private RskPwadmin rskPwadmin;

    public RskPwadmin getRskPwadmin() {
        return rskPwadmin;
    }

    public void setRskPwadmin(RskPwadmin rskPwadmin) {
        this.rskPwadmin = rskPwadmin;
    }
}
