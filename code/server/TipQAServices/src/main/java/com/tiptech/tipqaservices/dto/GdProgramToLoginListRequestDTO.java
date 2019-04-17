// LINT_TAG 659FA161A82FC746D9547262E48282C2BEBFEE11DF2D65D304E22D0C59675666
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GdProgramToLoginListRequestDTO extends BaseRequestDTO{
    private String programCode;

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getProgramCode() {
        return programCode;
    }
}
