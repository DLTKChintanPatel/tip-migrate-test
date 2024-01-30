// LINT_TAG 4C4F9ADD81F859D30E5734A9C63A41D4192BE4F0C369C33809B8EA9EF279FE33
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SkillsTestResultsResponseDTO extends BaseDTO{
    private List<SkillToEmpTestRecord> skillTestResultList;

    public List<SkillToEmpTestRecord> getSkillTestResultList() {
        return skillTestResultList;
    }

    public void setSkillTestResultList(List<SkillToEmpTestRecord> skillTestResultList) {
        this.skillTestResultList = skillTestResultList;
    }
    
    
}
