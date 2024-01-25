/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmSkillToCourseTemplate;
import com.tiptech.tipqadatamodel.domain.TmSkillToPrereqSkill;
import com.tiptech.tipqadatamodel.domain.TmSkillToProc;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetSkillTrainingGridDataResponseDTO extends BaseDTO{
    private List<TmSkillToProc> tmSkillToProcList;
    private List<TmSkillToPrereqSkill> tmSkillToPrereqSkillList;
    private List<TmSkillToCourseTemplate> tmSkillToCourseTemplateList;

    public List<TmSkillToProc> getTmSkillToProcList() {
        return tmSkillToProcList;
    }

    public void setTmSkillToProcList(List<TmSkillToProc> tmSkillToProcList) {
        this.tmSkillToProcList = tmSkillToProcList;
    }

    public List<TmSkillToPrereqSkill> getTmSkillToPrereqSkillList() {
        return tmSkillToPrereqSkillList;
    }

    public void setTmSkillToPrereqSkillList(List<TmSkillToPrereqSkill> tmSkillToPrereqSkillList) {
        this.tmSkillToPrereqSkillList = tmSkillToPrereqSkillList;
    }

    public List<TmSkillToCourseTemplate> getTmSkillToCourseTemplateList() {
        return tmSkillToCourseTemplateList;
    }

    public void setTmSkillToCourseTemplateList(List<TmSkillToCourseTemplate> tmSkillToCourseTemplateList) {
        this.tmSkillToCourseTemplateList = tmSkillToCourseTemplateList;
    }
    
    
}
