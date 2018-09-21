// LINT_TAG 91499E4FFDE474F8380A07838830673EDF53111D6304B048E6DA1597AE0CC6D2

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
