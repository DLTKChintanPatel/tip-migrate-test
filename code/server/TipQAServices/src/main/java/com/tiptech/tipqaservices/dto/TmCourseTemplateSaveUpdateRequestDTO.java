// LINT_TAG DBD0D8135058AC49EFC35A2817833EA34385C007E15C710BE3162F8A2BDA0AFF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TmCourseTemplateSaveUpdateRequestDTO extends BaseRequestDTO {
    private TmCourseTemplates tmCourseTemplate;
    private Boolean memoTextEdited;
    private String memoText;

    public TmCourseTemplates getTmCourseTemplate() {
        return tmCourseTemplate;
    }

    public void setTmCourseTemplate(TmCourseTemplates tmCourseTemplate) {
        this.tmCourseTemplate = tmCourseTemplate;
    }

    public Boolean isMemoTextEdited() {
        return memoTextEdited;
    }

    public void setMemoTextEdited(Boolean memoTextEdited) {
        this.memoTextEdited = memoTextEdited;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }
}
