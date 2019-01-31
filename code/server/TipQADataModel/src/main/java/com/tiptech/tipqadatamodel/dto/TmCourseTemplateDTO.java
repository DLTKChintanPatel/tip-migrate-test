// LINT_TAG 8D047041036056D24F564DF755AC08E8C45A4983CE4669AAC13C7C32B9BD6D51
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import org.springframework.beans.BeanUtils;

public class TmCourseTemplateDTO extends TmCourseTemplates{
    private String skillLevelDesc;

    public TmCourseTemplateDTO(TmCourseTemplates tmCourseTemplates) {
        BeanUtils.copyProperties(tmCourseTemplates, this);
        this.skillLevelDesc = null;
    }

    public String getSkillLevelDesc() {
        return skillLevelDesc;
    }

    public void setSkillLevelDesc(String skillLevelDesc) {
        this.skillLevelDesc = skillLevelDesc;
    }
}
