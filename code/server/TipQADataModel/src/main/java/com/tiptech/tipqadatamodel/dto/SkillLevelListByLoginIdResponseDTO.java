// LINT_TAG 48452648C8CD3785F8D8F05A64FE83D99909A8B7D6BA7B95D81FE4C9EB113908
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;

import java.util.List;

public class SkillLevelListByLoginIdResponseDTO extends BaseDTO{
    List<GSkillsToEmp> skillLevelsByLoginId;

    public List<GSkillsToEmp> getSkillLevelsByLoginId() {
        return skillLevelsByLoginId;
    }

    public void setSkillLevelsByLoginId(List<GSkillsToEmp> skillLevelsByLoginId) {
        this.skillLevelsByLoginId = skillLevelsByLoginId;
    }

}
