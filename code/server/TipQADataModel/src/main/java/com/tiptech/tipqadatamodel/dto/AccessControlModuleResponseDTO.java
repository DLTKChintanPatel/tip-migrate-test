// LINT_TAG CBD332E998D040134F08FD3746BFF5BD77F74209D4992A3CEC3CA4312A64C2EA
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcPwadmin;


public class AccessControlModuleResponseDTO extends BaseDTO{
    private AcPwadmin acPwadmin;

    public void setAcPwadmin(AcPwadmin acPwadmin) {
        this.acPwadmin = acPwadmin;
    }

    public AcPwadmin getAcPwadmin() {
        return acPwadmin;
    }
}
