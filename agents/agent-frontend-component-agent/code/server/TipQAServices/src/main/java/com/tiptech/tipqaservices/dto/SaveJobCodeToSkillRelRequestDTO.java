// LINT_TAG A5A70DD9DA3BE376BCF7F352417963943FE974BAED22D7F511CAA29E8884E35D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmJobCodeToSkillLevelRelationDetailsDTO;
import java.util.List;

public class SaveJobCodeToSkillRelRequestDTO extends BaseRequestDTO {

    private List<TmJobCodeToSkillLevelRelationDetailsDTO> jobCodeToSkillRelationList;
    private String jobCode;
    private boolean isNew;
    private boolean isDeleting;

    public List<TmJobCodeToSkillLevelRelationDetailsDTO> getJobCodeToSkillRelationList() {
        return jobCodeToSkillRelationList;
    }

    public void setJobCodeToSkillRelationList(List<TmJobCodeToSkillLevelRelationDetailsDTO> jobCodeToSkillRelationList) {
        this.jobCodeToSkillRelationList = jobCodeToSkillRelationList;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

}
