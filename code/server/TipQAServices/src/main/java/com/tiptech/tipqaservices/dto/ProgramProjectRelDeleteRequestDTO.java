// LINT_TAG 9C5572E6710F7609A9B4F7453EDE494366946A1B7FB409C6B2D31BC9F240BCB0

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ProgramProjectRelDeleteRequestDTO extends BaseRequestDTO {
    private long GProgramProjectRelPk;
    private String programCode;

    public long getGProgramProjectRelPk() {
        return GProgramProjectRelPk;
    }

    public void setGProgramProjectRelPk(long GProgramProjectRelPk) {
        this.GProgramProjectRelPk = GProgramProjectRelPk;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }
    
}
