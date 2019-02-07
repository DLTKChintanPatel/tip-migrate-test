// LINT_TAG 5E5F4D5529A61A7271DEA8EE6D359F65BF90142C395850A909C68F0DBDDC0EFF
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
