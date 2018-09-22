// LINT_TAG 39AF113450BECD46291A8E859564A12C934E617A210EB90CCFA2AC61CF94BF6C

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
