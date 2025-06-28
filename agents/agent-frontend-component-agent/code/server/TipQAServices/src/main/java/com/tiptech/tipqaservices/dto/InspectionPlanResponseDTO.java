/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.InspectionPlanDTO;
import java.util.List;

/**
 *
 * @author mob
 */
public class InspectionPlanResponseDTO extends BaseDTO {
    private List<InspectionPlanDTO> inspectionPlans;

    public List<InspectionPlanDTO> getInspectionPlans() {
        return inspectionPlans;
    }

    public void setInspectionPlans(List<InspectionPlanDTO> inspectionPlans) {
        this.inspectionPlans = inspectionPlans;
    }
    
}
