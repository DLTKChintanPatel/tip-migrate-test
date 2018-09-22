
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class NcTaskPlanTemplateNameResponseDTO extends BaseDTO{
    private List<TaskPlanTemplateLowerDTO> taskPlanTemplateNameData;

    public List<TaskPlanTemplateLowerDTO> getTaskPlanTemplateNameData() {
        return taskPlanTemplateNameData;
    }

    public void setTaskPlanTemplateNameData(List<TaskPlanTemplateLowerDTO> taskPlanTemplateNameData) {
        this.taskPlanTemplateNameData = taskPlanTemplateNameData;
    }

}
