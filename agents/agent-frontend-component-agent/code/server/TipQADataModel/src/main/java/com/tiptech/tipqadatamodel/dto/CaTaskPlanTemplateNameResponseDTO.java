// LINT_TAG 94D8333A2AB151F88879D7E926315363DCA7D721E704478D8C5C95EE55FAAD51

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class CaTaskPlanTemplateNameResponseDTO extends BaseDTO{
    private List<CaTaskPlanTemplateLowerDTO> taskPlanTemplateNameData;

    public List<CaTaskPlanTemplateLowerDTO> getTaskPlanTemplateNameData() {
        return taskPlanTemplateNameData;
    }

    public void setTaskPlanTemplateNameData(List<CaTaskPlanTemplateLowerDTO> taskPlanTemplateNameData) {
        this.taskPlanTemplateNameData = taskPlanTemplateNameData;
    }

}
