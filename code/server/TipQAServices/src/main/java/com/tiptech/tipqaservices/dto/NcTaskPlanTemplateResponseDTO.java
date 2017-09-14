/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcTaskPlanTemplateResponseDTO {
    NcTaskPlanTemplateUpper ncTaskPlanTemplateUpper;
    List<NcTaskPlanTemplateLower> NcTaskPlanTemplateLower;

    public NcTaskPlanTemplateUpper getNcTaskPlanTemplateUpper() {
        return ncTaskPlanTemplateUpper;
    }

    public void setNcTaskPlanTemplateUpper(NcTaskPlanTemplateUpper ncTaskPlanTemplateUpper) {
        this.ncTaskPlanTemplateUpper = ncTaskPlanTemplateUpper;
    }

    public List<NcTaskPlanTemplateLower> getNcTaskPlanTemplateLower() {
        return NcTaskPlanTemplateLower;
    }

    public void setNcTaskPlanTemplateLower(List<NcTaskPlanTemplateLower> NcTaskPlanTemplateLower) {
        this.NcTaskPlanTemplateLower = NcTaskPlanTemplateLower;
    }
    
}
