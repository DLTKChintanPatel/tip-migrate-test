// LINT_TAG 798E0CE0291B818D8A4FADAA1749481320A01632F645976F9B532BDD7E170493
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
