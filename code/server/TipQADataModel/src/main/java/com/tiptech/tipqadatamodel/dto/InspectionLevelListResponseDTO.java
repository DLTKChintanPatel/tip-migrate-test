// LINT_TAG 154BF295F301A7CC4E41216E32382D341C4BD2A70B9F1BB1B0B6CDE02A39B667
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import java.util.List;

/**
 *
 * @author rs
 */
public class InspectionLevelListResponseDTO extends BaseDTO{
    private List<GSampleLevels> inspectionLevelList;

    public List<GSampleLevels> getInspectionLevelList() {
        return inspectionLevelList;
    }

    public void setInspectionLevelList(List<GSampleLevels> inspectionLevelList) {
        this.inspectionLevelList = inspectionLevelList;
    }
}
