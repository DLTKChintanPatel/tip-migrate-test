// LINT_TAG C34E60F9450659B01D687BAA8C968CA00428A797C21DED92C807252D72BDF451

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
