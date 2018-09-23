// LINT_TAG 78578A3E86BCDDA828C203BBF5138ACB2D28A2252D0E32466FAE81E3C11724C5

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
