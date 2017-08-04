/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import java.util.List;
/**
 *
 * @author rs
 */
public class CaTaskPlanResponseDTO extends BaseDTO{
    
    private List<CaTaskPlan> caTaskPlan;
    
    public List<CaTaskPlan> getCaTaskPlan() {
        return caTaskPlan;
    }

    public void setCaTaskPlan(List<CaTaskPlan> caTaskPlan) {
        this.caTaskPlan = caTaskPlan;
    }
    
}
