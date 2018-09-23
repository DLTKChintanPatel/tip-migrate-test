// LINT_TAG D81CA7AB75DCCC5A62FFED0E008460BDD201B9D6D44538F851A89842C61DD534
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
