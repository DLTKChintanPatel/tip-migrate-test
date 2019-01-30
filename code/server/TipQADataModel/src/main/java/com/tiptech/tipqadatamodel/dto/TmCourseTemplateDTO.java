// LINT_TAG 3C29A8208B6E63DE3ABA442809DDE42C1D81E4E689F053F67D3E0FB6DC7C4FF0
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
