// LINT_TAG EEBF9D14595C7F3F62012DE6B4A70A5372B702D4296189E4316502F846DE812B

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class NcGeneralProgramDataDTO {
    
    private String programCode;
    private String businessUnit;
    private String useProgramMrbAppr;

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getUseProgramMrbAppr() {
        return useProgramMrbAppr;
    }

    public void setUseProgramMrbAppr(String useProgramMrbAppr) {
        this.useProgramMrbAppr = useProgramMrbAppr;
    }
    
}
