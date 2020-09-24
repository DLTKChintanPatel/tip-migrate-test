// LINT_TAG 26621BA711980090923E4619025F487C64A61D3C1E84344467B5589E0FB691CB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqAuxiliaryDataResponseDTO extends BaseDTO {
    private ApqPwadmin apqPwadmin;

    public ApqPwadmin getApqPwadmin() {
        return apqPwadmin;
    }

    public void setApqPwadmin(ApqPwadmin apqPwadmin) {
        this.apqPwadmin = apqPwadmin;
    }
}
