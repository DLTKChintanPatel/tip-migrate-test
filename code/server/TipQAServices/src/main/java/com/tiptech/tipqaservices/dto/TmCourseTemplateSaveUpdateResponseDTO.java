// LINT_TAG B075B3C3E8349DCC15BC7CB55F2BAB855917FC88796165691E2897859DF395A2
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
