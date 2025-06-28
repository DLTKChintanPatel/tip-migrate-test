// LINT_TAG CA4D321359F975D0565CC22427518CB2F4D9AC286D76C5E81C954D37BD566BAB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.TaskPlanTemplateForNcTypeDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class UpdateTaskPlanTemplateListForNcTypeRequestDTO extends BaseRequestDTO {
    private List<TaskPlanTemplateForNcTypeDTO> taskPlanTemplateList;

    public List<TaskPlanTemplateForNcTypeDTO> getTaskPlanTemplateList() {
        return taskPlanTemplateList;
    }

    public void setTaskPlanTemplateList(List<TaskPlanTemplateForNcTypeDTO> taskPlanTemplateList) {
        this.taskPlanTemplateList = taskPlanTemplateList;
    }
}
