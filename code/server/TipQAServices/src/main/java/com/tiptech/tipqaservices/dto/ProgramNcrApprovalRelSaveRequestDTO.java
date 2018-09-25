// LINT_TAG D4086172613A4E7EDBB7B0BF416DA91952FD02A2F0FA5A7F439D652E90FFE9BF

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
