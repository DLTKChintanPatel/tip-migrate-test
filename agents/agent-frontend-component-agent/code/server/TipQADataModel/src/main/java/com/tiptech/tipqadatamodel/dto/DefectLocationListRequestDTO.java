/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDefectLocation;

/**
 *
 * @author rs
 */
public class DefectLocationListRequestDTO extends BaseRequestDTO{
    private GDefectLocation defectLocation;

    public GDefectLocation getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(GDefectLocation defectLocation) {
        this.defectLocation = defectLocation;
    }
}
