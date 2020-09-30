// LINT_TAG 9B596E35381F483430C3C5245B202BEA8D71DE04633A241B8FF3CFFBB9B1EBF8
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
public class GTaskPlanTemplateDTO {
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
