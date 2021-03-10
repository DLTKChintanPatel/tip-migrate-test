// LINT_TAG 71A796B6A0E0D0658F72BEB49A4B63CD9F0D6AE688D8877A0236D9510B0665BD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FmeTaskPlanTemplatesResponseDTO extends BaseDTO{
    List<FmeTaskPlanTemplateDTO> taskPlanTemplates;

    public List<FmeTaskPlanTemplateDTO> getTaskPlanTemplates() {
        return taskPlanTemplates;
    }

    public void setTaskPlanTemplates(List<FmeTaskPlanTemplateDTO> taskPlanTemplates) {
        this.taskPlanTemplates = taskPlanTemplates;
    }

}
