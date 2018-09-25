// LINT_TAG 716DE5E68B52CDB5C9E56871FFF8DC23D3B4BB88E21647BD60B1E6CF1D069DB3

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
