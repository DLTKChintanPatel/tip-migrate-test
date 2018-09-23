// LINT_TAG A7A5ECBBB134BB88AE812B92BA451CB132E2F1431C9A732DF3C808A7F4056427

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ProgramNcrApprovalRelDeleteRequestDTO extends BaseRequestDTO{
    private long ncProgramToLoginPk;
    private String programCode;

    public long getNcProgramToLoginPk() {
        return ncProgramToLoginPk;
    }

    public void setNcProgramToLoginPk(long ncProgramToLoginPk) {
        this.ncProgramToLoginPk = ncProgramToLoginPk;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }
    
}
