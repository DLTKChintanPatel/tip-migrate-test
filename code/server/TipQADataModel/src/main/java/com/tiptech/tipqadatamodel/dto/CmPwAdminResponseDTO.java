// LINT_TAG 204EAD58DFBE04350405CCFD9FC24B7D9DB4E5B25E028A15682B5F34131D27E0
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmPwadmin;

public class CmPwAdminResponseDTO extends BaseDTO {
    private CmPwadmin cmPwadmin;

    public CmPwadmin getCmPwadmin() {
        return cmPwadmin;
    }

    public void setCmPwadmin(CmPwadmin cmPwadmin) {
        this.cmPwadmin = cmPwadmin;
    }

}
