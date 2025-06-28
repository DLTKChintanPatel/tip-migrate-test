// LINT_TAG 5A55F6479F1C3466FC904BD7DD86E47F69CD7FABC1656B6759EC20417CA47528
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmePwadmin;

public class FmePwAdminResponseDTO extends BaseDTO {
    private FmePwadmin fmePwadmin;

    public FmePwadmin getFmePwadmin() {
        return fmePwadmin;
    }

    public void setFmePwadmin(FmePwadmin fmePwadmin) {
        this.fmePwadmin = fmePwadmin;
    }
}
