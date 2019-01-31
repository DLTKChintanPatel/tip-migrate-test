// LINT_TAG 53987F4EDD94FFBBB385FCAE098ADE96B38B6A1988FB6C0F9CDCFA39F277F56E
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
