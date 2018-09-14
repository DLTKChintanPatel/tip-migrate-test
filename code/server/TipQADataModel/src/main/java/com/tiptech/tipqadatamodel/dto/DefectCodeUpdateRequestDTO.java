// LINT_TAG F2E586E42638A1EED14D26786A2662EA92CA323DD7D08B678051A312F0AC9F07
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;

/**
 *
 * @author rs
 */
public class DefectCodeUpdateRequestDTO extends BaseRequestDTO{
    private GDefectCodes defectRecord;
    private boolean isNew;

    public GDefectCodes getDefectRecord() {
        return defectRecord;
    }

    public void setDefectRecord(GDefectCodes defectRecord) {
        this.defectRecord = defectRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

}
