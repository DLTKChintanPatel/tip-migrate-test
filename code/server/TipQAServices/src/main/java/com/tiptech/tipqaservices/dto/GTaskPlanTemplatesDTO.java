// LINT_TAG 5C31AF40ACCED32548F1810D2448055EFBD662892ABBD1C245280BEECF2EFBD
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
public class GTaskPlanTemplatesDTO extends BaseDTO{
    List<GTaskPlanTemplateResponseDTO> taskPlanTemplates;

    public List<GTaskPlanTemplateResponseDTO> getTaskPlanTemplates() {
        return taskPlanTemplates;
    }

    public void setTaskPlanTemplates(List<GTaskPlanTemplateResponseDTO> taskPlanTemplates) {
        this.taskPlanTemplates = taskPlanTemplates;
    }
    
}
