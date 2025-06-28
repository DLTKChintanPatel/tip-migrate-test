// LINT_TAG 9CDF05E2216C2E93B965805F5575B9BA0433E141311381179394C622ECF43BA0
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.TmSkillToCourseTemplate;
import com.tiptech.tipqadatamodel.domain.TmSkillToPrereqSkill;
import com.tiptech.tipqadatamodel.domain.TmSkillToProc;

import java.util.List;

public class SkillLevelMigrationDTO {
    private GInspSkillLevel gInspSkillLevel;
    private List<TmSkillToCourseTemplate> tmSkillToCourseTemplateList;
    private List<TmSkillToPrereqSkill> tmSkillToPrereqSkillList;
    private List<TmSkillToProc> tmSkillToProcList;

    public GInspSkillLevel getgInspSkillLevel() {
        return gInspSkillLevel;
    }

    public void setgInspSkillLevel(GInspSkillLevel gInspSkillLevel) {
        this.gInspSkillLevel = gInspSkillLevel;
    }

    public List<TmSkillToCourseTemplate> getTmSkillToCourseTemplateList() {
        return tmSkillToCourseTemplateList;
    }

    public void setTmSkillToCourseTemplateList(List<TmSkillToCourseTemplate> tmSkillToCourseTemplateList) {
        this.tmSkillToCourseTemplateList = tmSkillToCourseTemplateList;
    }

    public List<TmSkillToPrereqSkill> getTmSkillToPrereqSkillList() {
        return tmSkillToPrereqSkillList;
    }

    public void setTmSkillToPrereqSkillList(List<TmSkillToPrereqSkill> tmSkillToPrereqSkillList) {
        this.tmSkillToPrereqSkillList = tmSkillToPrereqSkillList;
    }

    public List<TmSkillToProc> getTmSkillToProcList() {
        return tmSkillToProcList;
    }

    public void setTmSkillToProcList(List<TmSkillToProc> tmSkillToProcList) {
        this.tmSkillToProcList = tmSkillToProcList;
    }
}
