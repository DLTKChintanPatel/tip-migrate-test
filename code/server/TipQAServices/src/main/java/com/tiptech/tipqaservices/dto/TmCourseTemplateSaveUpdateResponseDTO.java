// LINT_TAG 540AE7743D60A513D9BD78F644B37811BD62FDFD61E94CFFE2BBF5D0282F9EDD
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
