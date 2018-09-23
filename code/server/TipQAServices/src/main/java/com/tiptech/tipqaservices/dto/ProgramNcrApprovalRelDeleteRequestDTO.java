// LINT_TAG E16A029CDEB127C13AC6866AC80504E01412909B89C8150715B2B1B7F0BDD764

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
