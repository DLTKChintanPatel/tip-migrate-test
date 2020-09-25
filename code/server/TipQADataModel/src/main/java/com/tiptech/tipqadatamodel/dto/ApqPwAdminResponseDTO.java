// LINT_TAG 2B0742379DAD7BA32A1C0460D3B2863745C2DCA038BF6D893F85EC7313BDE6D3
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqPwadmin;

public class ApqPwAdminResponseDTO extends BaseDTO {
    private ApqPwadmin apqPwadmin;

    public ApqPwadmin getApqPwadmin() {
        return apqPwadmin;
    }

    public void setApqPwadmin(ApqPwadmin apqPwadmin) {
        this.apqPwadmin = apqPwadmin;
    }
}
