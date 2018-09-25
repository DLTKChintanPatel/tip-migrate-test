// LINT_TAG 2FB7550C39D0CE1920113F0A954952F46640DB47C2B540E5A9A338F1A0B2E964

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
