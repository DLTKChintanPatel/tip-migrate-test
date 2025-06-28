// LINT_TAG 5A55F6479F1C3466FC904BD7DD86E47F69CD7FABC1656B6759EC20417CA47528
package com.tiptech.tipqadatamodel.dto;


import com.tiptech.tipqadatamodel.domain.FmePwadmin;
import com.tiptech.tipqadatamodel.domain.RskPwadmin;

public class RskPwAdminResponseDTO extends BaseDTO {
    private RskPwadmin rskPwadmin;

    public RskPwadmin getRskPwadmin() {
        return rskPwadmin;
    }

    public void setRskPwadmin(RskPwadmin rskPwadmin) {
        this.rskPwadmin = rskPwadmin;
    }
}
