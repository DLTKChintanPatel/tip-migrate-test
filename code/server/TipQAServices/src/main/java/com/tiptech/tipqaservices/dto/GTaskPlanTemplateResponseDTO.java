// LINT_TAG 55A9465A84BFD282D856A97D8B5E2B35B86D53AA8C804A3FEC1EC5007DB6CA5E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GTaskPlanTemplateResponseDTO {
    GTaskPlanTemplateUpper gTaskPlanTemplateUpper;
    List<GTaskPlanTemplateLower> GTaskPlanTemplateLower;

    public GTaskPlanTemplateUpper getGTaskPlanTemplateUpper() {
        return gTaskPlanTemplateUpper;
    }

    public void setGTaskPlanTemplateUpper(GTaskPlanTemplateUpper gTaskPlanTemplateUpper) {
        this.gTaskPlanTemplateUpper = gTaskPlanTemplateUpper;
    }

    public List<GTaskPlanTemplateLower> getGTaskPlanTemplateLower() {
        return GTaskPlanTemplateLower;
    }

    public void setGTaskPlanTemplateLower(List<GTaskPlanTemplateLower> GTaskPlanTemplateLower) {
        this.GTaskPlanTemplateLower = GTaskPlanTemplateLower;
    }
    
}
