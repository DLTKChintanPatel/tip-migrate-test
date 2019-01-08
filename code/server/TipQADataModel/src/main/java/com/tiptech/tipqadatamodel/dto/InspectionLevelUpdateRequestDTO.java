// LINT_TAG 245C8943E50B029B9E8A528541E5CC0D06B69A897C01C9D6911DD74581E6CE36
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
public class InspectionLevelUpdateRequestDTO extends BaseRequestDTO{
    private GSampleLevels inspectionLevel;
    private boolean isNew;

    public GSampleLevels getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(GSampleLevels inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
