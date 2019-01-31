// LINT_TAG BF9C0414F01B4F06C4F18B5B93E18C2F59F9F2E42DEB1FE14BCEFC90890CE569
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmpHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class EmployeeToSkillRelationHistoryResponseDTO extends BaseDTO{
    private List<GSkillsToEmpHist> skillToEmployeeRelHistList;

    public List<GSkillsToEmpHist> getSkillToEmployeeRelHistList() {
        return skillToEmployeeRelHistList;
    }

    public void setSkillToEmployeeRelHistList(List<GSkillsToEmpHist> skillToEmployeeRelHistList) {
        this.skillToEmployeeRelHistList = skillToEmployeeRelHistList;
    }
    
}
