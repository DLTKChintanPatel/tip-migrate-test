// LINT_TAG B02E2D2CE81071CCF90CD907E98CAD4BF786DCBCD3B58F94BF771562ACCD6E5F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanDTO;

import java.util.List;
/**
 *
 * @author rs
 */
public class CaTaskPlanListDTO extends BaseDTO{
    
    private List<CaTaskPlanDTO> caTaskPlans;

    public List<CaTaskPlanDTO> getCaTaskPlans() {
        return caTaskPlans;
    }

    public void setCaTaskPlans(List<CaTaskPlanDTO> caTaskPlans) {
        this.caTaskPlans = caTaskPlans;
    }

    @Override
    public String toString() {
        return "CaTaskPlanListDTO{" + "caTaskPlans=" + caTaskPlans + '}';
    }
    
    
}
