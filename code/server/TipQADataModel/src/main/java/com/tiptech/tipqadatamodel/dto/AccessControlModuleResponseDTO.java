// LINT_TAG B56EA5BA748194091C84252BAF40A467E9BFF25FD8AD3B6DB2D576EFCCE587D0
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
