// LINT_TAG 578EE712B5D5C65D351CE3F9D42C077CB5487601BCED228828D0920D4BCCFC62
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
