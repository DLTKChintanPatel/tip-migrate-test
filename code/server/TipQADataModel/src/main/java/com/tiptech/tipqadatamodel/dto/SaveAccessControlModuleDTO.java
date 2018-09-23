// LINT_TAG 8FA42CD3309D4E16F6DD638615A0C74580E98B04ACF72D0C64964FDDC6EB69B0
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcPwadmin;


public class SaveAccessControlModuleDTO {
    private AcPwadmin acPwadmin;

    public void setAcPwadmin(AcPwadmin acPwadmin) {
        this.acPwadmin = acPwadmin;
    }

    public AcPwadmin getAcPwadmin() {
        return acPwadmin;
    }
}
