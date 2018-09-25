// LINT_TAG D7058F22137EE131EDF85EBF9612A91252429E80BB7610DDAB99B788A0B60519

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
