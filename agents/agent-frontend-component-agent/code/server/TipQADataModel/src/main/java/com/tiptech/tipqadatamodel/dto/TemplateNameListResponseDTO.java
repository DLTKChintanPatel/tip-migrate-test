
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import java.util.List;

/**
 *
 * @author Anand
 */
public class TemplateNameListResponseDTO extends BaseDTO{
    private List<NcTaskPlanTemplateUpper> templateNameList;

    public List<NcTaskPlanTemplateUpper> getTemplateNameList() {
        return templateNameList;
    }

    public void setTemplateNameList(List<NcTaskPlanTemplateUpper> templateNameList) {
        this.templateNameList = templateNameList;
    }
 
}
