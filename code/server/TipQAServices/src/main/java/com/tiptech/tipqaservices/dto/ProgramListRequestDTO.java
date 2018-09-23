// LINT_TAG C3483C2DB20D5C9EB2F5BD0AE4D993A5D9C71723A31EB0E8B5BFFEE76571785A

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
