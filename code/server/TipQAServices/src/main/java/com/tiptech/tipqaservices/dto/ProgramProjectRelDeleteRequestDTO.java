// LINT_TAG 138D29EC4EF1D6C04B0C11DC28A5EB9BFF30C03B7493A56FB56D4801C0BAF620

package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class ProgramProjectRelDeleteRequestDTO {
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
