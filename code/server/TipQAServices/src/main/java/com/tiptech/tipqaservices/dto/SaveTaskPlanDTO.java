/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SaveTaskPlanDTO extends BaseDTO{
     private List<CaTaskPlan> CaTaskPlan;

    public List<CaTaskPlan> getCaTaskPlan() {
        return CaTaskPlan;
    }

    public void setCaTaskPlan(List<CaTaskPlan> CaTaskPlan) {
        this.CaTaskPlan = CaTaskPlan;
    }
    
}
