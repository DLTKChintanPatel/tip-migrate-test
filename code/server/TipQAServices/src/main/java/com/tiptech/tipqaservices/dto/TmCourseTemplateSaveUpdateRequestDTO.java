// LINT_TAG 34878A9EC76194C7505695FAE387B03E03EE9F0278109E5A21CF5877A35D0C54
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TmCourseTemplateSaveUpdateRequestDTO extends BaseRequestDTO {
    TmCourseTemplates tmCourseTemplate;

    public TmCourseTemplates getTmCourseTemplate() {
        return tmCourseTemplate;
    }

    public void setTmCourseTemplate(TmCourseTemplates tmCourseTemplate) {
        this.tmCourseTemplate = tmCourseTemplate;
    }
}
