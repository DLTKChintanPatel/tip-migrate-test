// LINT_TAG 280E44D268BD56D0890946CD28005D534DBC474BCAA0FCD6591F859BAB61BDDE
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
