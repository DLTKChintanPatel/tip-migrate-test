// LINT_TAG 6CCA444784447EE1F3222B0C6C8FD78C611B74C59619A5D83EB124D314EDF57F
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
public class GTaskPlanTemplatesResponseDTO extends BaseDTO{
    List<GTaskPlanTemplateDTO> taskPlanTemplates;

    public List<GTaskPlanTemplateDTO> getTaskPlanTemplates() {
        return taskPlanTemplates;
    }

    public void setTaskPlanTemplates(List<GTaskPlanTemplateDTO> taskPlanTemplates) {
        this.taskPlanTemplates = taskPlanTemplates;
    }

}
