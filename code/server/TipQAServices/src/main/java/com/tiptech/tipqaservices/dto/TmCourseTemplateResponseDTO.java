// LINT_TAG C3F8559654F64559FA5422CE5CEFFB579546DDE31384FA640B12607A538430F5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class TmCourseTemplateResponseDTO extends BaseDTO {

    private List<TmCourseTemplates> courseTemplates;

    public TmCourseTemplateResponseDTO() {
    }

    public List<TmCourseTemplates> getCourseTemplates() {
        return courseTemplates;
    }

    public void setCourseTemplates(List<TmCourseTemplates> courseTemplates) {
        this.courseTemplates = courseTemplates;
    }

}
