// LINT_TAG 5B387CA64E712ECD0A632ED264E2B4E0658AD8E234884EC28EB47A340599775B

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcProLog;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

/**
 *
 * @author Anand
 */
public class ProjectNcrApprovalRelSaveRequestDTO extends BaseRequestDTO {
    private List<NcProLog> ncProjectToLoginRel;
    private String ncProject;
    private long oldRecordKey;

    public List<NcProLog> getNcProjectToLoginRel() {
        return ncProjectToLoginRel;
    }

    public void setNcProjectToLoginRel(List<NcProLog> ncProjectToLoginRel) {
        this.ncProjectToLoginRel = ncProjectToLoginRel;
    }

    public String getNcProject() {
        return ncProject;
    }

    public void setNcProject(String ncProject) {
        this.ncProject = ncProject;
    }
    
    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }
    
}
