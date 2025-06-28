// LINT_TAG 8582EE9F0C1C8A857FC2A922F2B9007E870BBE880C7B37E2B75DDDFD6815D0C8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TaskPlanTemplateForNcTypeDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class GetTaskPlanTemplateListForNcTypeResponseDTO extends BaseDTO {
    private List<TaskPlanTemplateForNcTypeDTO> taskPlanTemplateList;

    public List<TaskPlanTemplateForNcTypeDTO> getTaskPlanTemplateList() {
        return taskPlanTemplateList;
    }

    public void setTaskPlanTemplateList(List<TaskPlanTemplateForNcTypeDTO> taskPlanTemplateList) {
        this.taskPlanTemplateList = taskPlanTemplateList;
    }
}
