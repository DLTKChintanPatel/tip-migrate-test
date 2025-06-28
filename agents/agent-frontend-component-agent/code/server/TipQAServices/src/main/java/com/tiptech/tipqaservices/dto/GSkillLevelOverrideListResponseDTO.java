// LINT_TAG 1231078481F97C08369B5D46230987D2868B5CECC5704473332E07177D61CE16
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GSkillLevelOverrideListResponseDTO extends BaseDTO {

    private List<GSkillLevelOverride> gSkillLevelOverrideList;

    public List<GSkillLevelOverride> getgSkillLevelOverrideList() {
        return gSkillLevelOverrideList;
    }

    public void setgSkillLevelOverrideList(List<GSkillLevelOverride> gSkillLevelOverrideList) {
        this.gSkillLevelOverrideList = gSkillLevelOverrideList;
    }
}