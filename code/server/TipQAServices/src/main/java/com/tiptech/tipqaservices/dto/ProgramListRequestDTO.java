
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
/**
 *
 * @author Anand
 */
public class ProgramListRequestDTO extends BaseRequestDTO{
    private String programCode;

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

}
