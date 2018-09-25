// LINT_TAG 36DBE7B7A37AAB1555F77601EE23DB6BCD78F0F6BA7FDACD1BC92247B22426E2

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
