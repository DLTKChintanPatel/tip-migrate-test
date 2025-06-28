// LINT_TAG 4E147A69CFB4179FC9AA2000E0C6271265E44AE7836C9C709EA5A081CE180BE0

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaTemplateNameListResponseDTO extends BaseDTO{
    private List<CaTaskPlanTemplateUpper> templateNameList;

    public List<CaTaskPlanTemplateUpper> getTemplateNameList() {
        return templateNameList;
    }

    public void setTemplateNameList(List<CaTaskPlanTemplateUpper> templateNameList) {
        this.templateNameList = templateNameList;
    }
 
}
