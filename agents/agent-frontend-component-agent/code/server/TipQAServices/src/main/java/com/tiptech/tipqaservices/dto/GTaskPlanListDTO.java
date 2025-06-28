// LINT_TAG BEF9309650A9EBE74A5F8560D56B0606631F6D34FB6E73CA1D9B4B2E27DE56EE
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
public class GTaskPlanListDTO extends BaseDTO{
    private List<GTaskPlanDTO> gTaskPlans;

    public List<GTaskPlanDTO> getGTaskPlans() {
        return gTaskPlans;
    }

    public void setGTaskPlans(List<GTaskPlanDTO> gTaskPlans) {
        this.gTaskPlans = gTaskPlans;
    }    
}
