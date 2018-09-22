// LINT_TAG 6CD4098F474E656EBF3715B315982694569FCC9208E4668E552EB4C6A6C2DC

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
