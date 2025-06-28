// LINT_TAG 24463053BFD446B925910339D2E9AF612360D5D79654B2E9FDFC3BC51B0D1C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CaTaskPlanTemplateDTO extends BaseDTO{
    
    List<CaTaskPlanTemplateResponseDTO> taskPlanTemplates;

    public List<CaTaskPlanTemplateResponseDTO> getTaskPlanTemplates() {
        return taskPlanTemplates;
    }

    public void setTaskPlanTemplates(List<CaTaskPlanTemplateResponseDTO> taskPlanTemplates) {
        this.taskPlanTemplates = taskPlanTemplates;
    }

    @Override
    public String toString() {
        return "CaTaskPlanTemplateDTO{" + "taskPlanTemplates=" + taskPlanTemplates + '}';
    }
    
    
}
