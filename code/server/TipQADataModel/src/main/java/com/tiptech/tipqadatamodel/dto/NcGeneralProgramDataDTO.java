// LINT_TAG F30BC2240E3859FB7842869ED8E60464E44E5F70073EB9079B66A8E92F62D1F3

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
