// LINT_TAG CDE86B1C6C2D94F7C96D6C3C77ABBC1D73036E571579940E384DB6FA48E7A37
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
