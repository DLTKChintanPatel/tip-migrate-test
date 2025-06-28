// LINT_TAG 8B9990CD400335DEC878168BDEAFC5AC062CFD4EE3DF2E68D53E636BB906735F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TmJobCodeToSkillLevelRelationDetailsDTO;
import java.util.List;

public class GetJobCodeToSkillRelResponseDTO extends BaseDTO {

    private List<TmJobCodeToSkillLevelRelationDetailsDTO> jobCodeToSkillRelationList;
    private boolean duplicateEntry;

    public List<TmJobCodeToSkillLevelRelationDetailsDTO> getJobCodeToSkillRelationList() {
        return jobCodeToSkillRelationList;
    }

    public void setJobCodeToSkillRelationList(List<TmJobCodeToSkillLevelRelationDetailsDTO> jobCodeToSkillRelationList) {
        this.jobCodeToSkillRelationList = jobCodeToSkillRelationList;
    }

    public boolean isDuplicateEntry() {
        return duplicateEntry;
    }

    public void setDuplicateEntry(boolean duplicateEntry) {
        this.duplicateEntry = duplicateEntry;
    }

}
