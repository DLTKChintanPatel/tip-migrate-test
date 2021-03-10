// LINT_TAG 1854F3D729FD3A80E9E9A0F2B07592B939727BE3FD24498DE4A83FA46695FABC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanTemplateLowerDetailsDTO;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FmeTaskPlanTemplateDTO {
    FmeTaskPlanTemplateUpper fmeTaskPlanTemplateUpper;
    List<FmeTaskPlanTemplateLowerDetailsDTO> fmeTaskPlanTemplateLower;

    public FmeTaskPlanTemplateUpper getFmeTaskPlanTemplateUpper() {
        return fmeTaskPlanTemplateUpper;
    }

    public void setFmeTaskPlanTemplateUpper(FmeTaskPlanTemplateUpper fmeTaskPlanTemplateUpper) {
        this.fmeTaskPlanTemplateUpper = fmeTaskPlanTemplateUpper;
    }

    public List<FmeTaskPlanTemplateLowerDetailsDTO> getFmeTaskPlanTemplateLower() {
        return fmeTaskPlanTemplateLower;
    }

    public void setFmeTaskPlanTemplateLower(List<FmeTaskPlanTemplateLowerDetailsDTO> fmeTaskPlanTemplateLower) {
        this.fmeTaskPlanTemplateLower = fmeTaskPlanTemplateLower;
    }

}
