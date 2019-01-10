// LINT_TAG 65229AF5A9C7C503FBD9E64620DC8AB8593D9AEB29750CAD0062E8513750324C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSampleLevels;

/**
 *
 * @author rs
 */
public class InspectionLevelUpdateResponseDTO extends BaseDTO{
    private GSampleLevels inspectionLevel;

    public GSampleLevels getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(GSampleLevels inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }
}
