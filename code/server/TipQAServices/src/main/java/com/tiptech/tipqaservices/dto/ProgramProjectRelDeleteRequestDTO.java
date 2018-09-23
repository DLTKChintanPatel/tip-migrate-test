// LINT_TAG ED5C53A29182397DD8D2DAD734682173A21D779DABFDF5B86A1495C895D49CD1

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
