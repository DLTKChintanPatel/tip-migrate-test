// LINT_TAG 8A727A9DF7C5A7BC0EB67B7F7348633231300C28707C01927485A3331458D2BF

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcProgramToLogin;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProgramNcrApprovalRelSaveRequestDTO extends BaseRequestDTO{
    private List<NcProgramToLogin> ncProgramToLoginRel;
    private String programCode;
    private long oldRecordKey;

    public List<NcProgramToLogin> getNcProgramToLoginRel() {
        return ncProgramToLoginRel;
    }

    public void setNcProgramToLoginRel(List<NcProgramToLogin> ncProgramToLoginRel) {
        this.ncProgramToLoginRel = ncProgramToLoginRel;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }
    
}
