// LINT_TAG 7383418254ECD7AE7E756A91C65D329B72A8CA88C062202F0635BBAD9CAE918F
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
