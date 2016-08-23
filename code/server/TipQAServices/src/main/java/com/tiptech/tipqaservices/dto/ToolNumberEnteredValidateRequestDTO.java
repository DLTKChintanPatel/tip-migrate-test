package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import java.util.List;

public class ToolNumberEnteredValidateRequestDTO extends UserLoginResponseDTO{
    private String toolNum;
    private List<GSkillsToEmp> skillsToEmpList;
    private String gageValidate;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public List<GSkillsToEmp> getSkillsToEmpList() {
        return skillsToEmpList;
    }

    public void setSkillsToEmpList(List<GSkillsToEmp> skillLevels) {
        this.skillsToEmpList = skillLevels;
    }

    public String getGageValidate() {
        return gageValidate;
    }

    public void setGageValidate(String gageValidate) {
        this.gageValidate = gageValidate;
    }
}
