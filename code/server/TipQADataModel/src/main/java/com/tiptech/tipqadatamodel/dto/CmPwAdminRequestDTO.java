// LINT_TAG 8B6A92A161828295358B3CFF45E322E60C056EEFEA9DED9DCBF25BB738EFC4FE
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmPwadmin;

public class CmPwAdminRequestDTO extends BaseRequestDTO {
    private CmPwadmin cmPwadmin;

    public CmPwadmin getCmPwadmin() {
        return cmPwadmin;
    }

    public void setCmPwadmin(CmPwadmin cmPwadmin) {
        this.cmPwadmin = cmPwadmin;
    }

}
