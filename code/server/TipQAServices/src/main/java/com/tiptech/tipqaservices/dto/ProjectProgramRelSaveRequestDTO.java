// LINT_TAG 17D1DAE4301CA6FD32D40DD622B945AE873D40E609D3EBEDC12A7ADBAC0C67BC

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProjectProgramRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProjectProgramRelSaveRequestDTO extends BaseRequestDTO{
    private List<GProjectProgramRel> gProjectProgramRel;
    private String project;
    private long oldRecordKey;

    public List<GProjectProgramRel> getgProjectProgramRel() {
        return gProjectProgramRel;
    }

    public void setgProjectProgramRel(List<GProjectProgramRel> gProjectProgramRel) {
        this.gProjectProgramRel = gProjectProgramRel;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }
      
}
