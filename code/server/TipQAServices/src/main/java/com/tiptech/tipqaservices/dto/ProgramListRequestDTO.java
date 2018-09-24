// LINT_TAG 8F8777421D55A3B2FF695E06EDA8AEB8BCEBF1412ED52F0C65966DE2F677661F

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
/**
 *
 * @author Anand
 */
public class ProgramListRequestDTO extends BaseRequestDTO{
    private String programCode;
    private String programDesc;
    private String useProgramMrbAppr;
    

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getProgramDesc() {
        return programDesc;
    }

    public void setProgramDesc(String programDesc) {
        this.programDesc = programDesc;
    }

    public String getUseProgramMrbAppr() {
        return useProgramMrbAppr;
    }

    public void setUseProgramMrbAppr(String useProgramMrbAppr) {
        this.useProgramMrbAppr = useProgramMrbAppr;
    }
    
}
