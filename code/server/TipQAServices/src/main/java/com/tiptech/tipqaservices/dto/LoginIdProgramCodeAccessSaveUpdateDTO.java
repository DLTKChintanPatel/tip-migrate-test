// LINT_TAG 14A6A9FEA57160052E5AB39E957CEDE3F701814313B3C6987EEDADD7ACA82BCF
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
