// LINT_TAG 5AD696CAF5130151903A63261746DDC9EC949D2AFDBB89DA2718833B64C2B7D4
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
