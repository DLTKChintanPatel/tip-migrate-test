// LINT_TAG 662688A4EE8F32205E74CEB7227340C5705BE6E03737CDE68AE56CED75272A4D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TmCourseTemplateDTO;

public class TmCourseTemplateSaveUpdateResponseDTO extends BaseDTO {
    TmCourseTemplateDTO tmCourseTemplate;
    boolean tmSetupValidationFailed;

    public TmCourseTemplateDTO getTmCourseTemplate() {
        return tmCourseTemplate;
    }

    public void setTmCourseTemplate(TmCourseTemplateDTO tmCourseTemplate) {
        this.tmCourseTemplate = tmCourseTemplate;
    }

    public boolean isTmSetupValidationFailed() {
        return tmSetupValidationFailed;
    }

    public void setTmSetupValidationFailed(boolean tmSetupValidationFailed) {
        this.tmSetupValidationFailed = tmSetupValidationFailed;
    }
}
