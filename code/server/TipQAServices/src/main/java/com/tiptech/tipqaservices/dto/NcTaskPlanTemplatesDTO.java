// LINT_TAG 1C538D97AB978B1D1B4C833A22A11B3D42ADD8FD769E0D49A3E84E0CD63C8809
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
public class NcTaskPlanTemplatesDTO extends BaseDTO{
    List<NcTaskPlanTemplateResponseDTO> taskPlanTemplates;
    private boolean typeTemplateRel = true;

    public List<NcTaskPlanTemplateResponseDTO> getTaskPlanTemplates() {
        return taskPlanTemplates;
    }

    public void setTaskPlanTemplates(List<NcTaskPlanTemplateResponseDTO> taskPlanTemplates) {
        this.taskPlanTemplates = taskPlanTemplates;
    }

    public boolean isTypeTemplateRel() {
        return typeTemplateRel;
    }

    public void setTypeTemplateRel(boolean typeTemplateRel) {
        this.typeTemplateRel = typeTemplateRel;
    }
}
