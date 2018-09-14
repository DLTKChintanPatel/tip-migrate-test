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
public class DefectLocationUpdateRequestDTO extends BaseRequestDTO{
    private GDefectLocation defectRecord;
    private boolean isNew;

    public GDefectLocation getDefectRecord() {
        return defectRecord;
    }

    public void setDefectRecord(GDefectLocation defectRecord) {
        this.defectRecord = defectRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
