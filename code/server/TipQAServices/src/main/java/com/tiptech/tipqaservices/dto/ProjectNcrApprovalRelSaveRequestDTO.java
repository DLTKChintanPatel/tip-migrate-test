// LINT_TAG 44049A98FF2E38F6DA9B2E1ADAEF1892C8371D2E6149C5F7BF6AC632B6D2AB33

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
