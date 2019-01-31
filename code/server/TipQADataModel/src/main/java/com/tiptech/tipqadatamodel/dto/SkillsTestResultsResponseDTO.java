// LINT_TAG 5F95DFA1AE915B8D24FDF3512E4768751FBEF2D27EF640EC7811B428882F3B12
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
