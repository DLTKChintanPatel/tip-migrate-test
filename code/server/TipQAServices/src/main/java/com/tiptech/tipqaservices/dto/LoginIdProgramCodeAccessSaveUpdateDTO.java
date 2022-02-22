// LINT_TAG 849F1093C4B00A7A09CD1C99471B61685E7ECD0B029D51610D65C5F55A55FB32
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class LoginIdProgramCodeAccessSaveUpdateDTO extends BaseRequestDTO {
    private String loginId;
    private String programCode;
    private long gProgramCodeRelPk;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public long getgProgramCodeRelPk() {
        return gProgramCodeRelPk;
    }

    public void setgProgramCodeRelPk(long gProgramCodeRelPk) {
        this.gProgramCodeRelPk = gProgramCodeRelPk;
    }
}
