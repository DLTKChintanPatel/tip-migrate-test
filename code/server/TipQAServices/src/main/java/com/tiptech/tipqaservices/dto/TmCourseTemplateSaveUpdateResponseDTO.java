// LINT_TAG 60E30F9631EDE20B02F7DE84E3B64B0867B49B68E947B753FD65715551B32EA2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TmCourseTemplateDTO;

public class TmCourseTemplateSaveUpdateResponseDTO extends BaseDTO {
    TmCourseTemplateDTO tmCourseTemplate;

    public TmCourseTemplateDTO getTmCourseTemplate() {
        return tmCourseTemplate;
    }

    public void setTmCourseTemplate(TmCourseTemplateDTO tmCourseTemplate) {
        this.tmCourseTemplate = tmCourseTemplate;
    }
}
