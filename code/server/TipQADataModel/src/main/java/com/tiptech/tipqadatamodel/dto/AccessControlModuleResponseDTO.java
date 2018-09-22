// LINT_TAG FEE50A02F31365E65EC9209BCBB1CBA04EE1C297E5F02D92BC93E4CF8B4139CA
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
