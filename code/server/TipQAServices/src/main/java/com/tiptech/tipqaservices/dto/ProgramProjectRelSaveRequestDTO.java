// LINT_TAG C9307EADFE6CB55587A606FC424D9DCF16EAFFD85010E76BD69F8BE54D0375E7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProgramProjectRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProgramProjectRelSaveRequestDTO extends BaseRequestDTO{
    
    private List<GProgramProjectRel> gProgramProjectRel;
    private String programCode;
    private long oldRecordKey;

    public List<GProgramProjectRel> getgProgramProjectRel() {
        return gProgramProjectRel;
    }

    public void setgProgramProjectRel(List<GProgramProjectRel> gProgramProjectRel) {
        this.gProgramProjectRel = gProgramProjectRel;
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
