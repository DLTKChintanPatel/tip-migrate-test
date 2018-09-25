// LINT_TAG 6E8C94EDADC416EB4DA3528B85353706FDBDC707A89549AEA9A76900B8C16910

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
