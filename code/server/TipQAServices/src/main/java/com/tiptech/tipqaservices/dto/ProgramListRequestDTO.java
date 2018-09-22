// LINT_TAG 5BD36D0133CE9D67D0A5CC8FACFD56398ACDBB654EA45C961346E8EE97E48609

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
