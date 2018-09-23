// LINT_TAG 6757FBFCCC680552BC90EBBE6D92AE3AD68494A1EE60D4A0F264BEC09BAC1222

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcProLog;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProjectNcrApprovalRelSaveRequestDTO {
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
