// LINT_TAG E443FCE82D65D571F0F4600488A01F5DC9DD404110817895B7EC1EACA87A78EF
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
