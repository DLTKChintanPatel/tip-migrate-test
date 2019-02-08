// LINT_TAG 553B0BEB05D75F491C2486C6012AA0917ECD5F2134D417919B8B452CC834D023
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeTaskPlanTempRelListResponseDTO extends BaseDTO{
    List<CaTypeTaskPlanTempRelDTO> caTypeTaskPlanTempRelList;

    public List<CaTypeTaskPlanTempRelDTO> getCaTypeTaskPlanTempRelList() {
        return caTypeTaskPlanTempRelList;
    }

    public void setCaTypeTaskPlanTempRelList(List<CaTypeTaskPlanTempRelDTO> caTypeTaskPlanTempRelList) {
        this.caTypeTaskPlanTempRelList = caTypeTaskPlanTempRelList;
    }

    @Override
    public String toString() {
        return "CaTypeTaskPlanTempRelListResponseDTO{" + "caTypeTaskPlanTempRelList=" + caTypeTaskPlanTempRelList + '}';
    }
    
    
}
