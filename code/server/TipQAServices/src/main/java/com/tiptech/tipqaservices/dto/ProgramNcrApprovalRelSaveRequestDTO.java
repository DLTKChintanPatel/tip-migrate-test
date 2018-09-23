// LINT_TAG 3AF94AE851CE518D13F23AA2B9002C96425BBBB8B3087432F7BC769CB6BC3EBA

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
