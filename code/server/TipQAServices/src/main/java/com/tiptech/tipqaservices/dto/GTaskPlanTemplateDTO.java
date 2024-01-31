// LINT_TAG D084A4133473D62B1678E1A6FD219CBC07A6B2434CC82512EB06BC2E35A1B278
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.GTaskPlanTemplateLowerDetailsDTO;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GTaskPlanTemplateDTO {
    GTaskPlanTemplateUpper gTaskPlanTemplateUpper;
    List<GTaskPlanTemplateLowerDetailsDTO> GTaskPlanTemplateLower;

    public GTaskPlanTemplateUpper getGTaskPlanTemplateUpper() {
        return gTaskPlanTemplateUpper;
    }

    public void setGTaskPlanTemplateUpper(GTaskPlanTemplateUpper gTaskPlanTemplateUpper) {
        this.gTaskPlanTemplateUpper = gTaskPlanTemplateUpper;
    }

    public List<GTaskPlanTemplateLowerDetailsDTO> getGTaskPlanTemplateLower() {
        return GTaskPlanTemplateLower;
    }

    public void setGTaskPlanTemplateLower(List<GTaskPlanTemplateLowerDetailsDTO> GTaskPlanTemplateLower) {
        this.GTaskPlanTemplateLower = GTaskPlanTemplateLower;
    }

}
