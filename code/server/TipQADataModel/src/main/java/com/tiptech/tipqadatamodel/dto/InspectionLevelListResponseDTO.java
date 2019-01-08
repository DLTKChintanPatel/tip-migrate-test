// LINT_TAG 4D3085FB73371A111B1CB5E6616148C89048003BBD4B04B0C37CD8D51CE676BD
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
