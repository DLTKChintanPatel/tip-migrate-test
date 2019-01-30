// LINT_TAG 8939380B3FC1636C208252B9F0BC291E4BDFD277E37AA079510727907EA4CCD8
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
