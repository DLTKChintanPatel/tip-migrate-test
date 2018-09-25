// LINT_TAG F9B5A8704EC7E8A863BC388FA21F3BF79AAD3AEB387D225804D80D52F0FB2E80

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
