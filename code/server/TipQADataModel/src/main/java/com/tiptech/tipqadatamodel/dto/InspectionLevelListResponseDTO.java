// LINT_TAG 7B63232B8C3B3F05A460D0F9D47F6E9C4540F1759DC25AF6FDF885347549A438
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class InspectionLevelListResponseDTO extends BaseDTO{
    private List<GSampleLevelsDTO> inspectionLevelList;

    public List<GSampleLevelsDTO> getInspectionLevelList() {
        return inspectionLevelList;
    }

    public void setInspectionLevelList(List<GSampleLevelsDTO> inspectionLevelList) {
        this.inspectionLevelList = inspectionLevelList;
    }

}
