// LINT_TAG 20E8C725A3EBA62834C880D0B3F3799AFF2E63CAE0E626D02E9C8D62DA64EA80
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
