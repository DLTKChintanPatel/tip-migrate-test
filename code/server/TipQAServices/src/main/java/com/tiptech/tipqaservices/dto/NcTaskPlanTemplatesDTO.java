/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcTaskPlanTemplatesDTO {
    List<NcTaskPlanTemplateResponseDTO> taskPlanTemplates;

    public List<NcTaskPlanTemplateResponseDTO> getTaskPlanTemplates() {
        return taskPlanTemplates;
    }

    public void setTaskPlanTemplates(List<NcTaskPlanTemplateResponseDTO> taskPlanTemplates) {
        this.taskPlanTemplates = taskPlanTemplates;
    }
    
}
