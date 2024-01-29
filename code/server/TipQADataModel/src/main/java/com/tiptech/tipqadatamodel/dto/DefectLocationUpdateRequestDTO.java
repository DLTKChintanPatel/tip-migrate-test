// LINT_TAG 96344F5571B1BEC8837C9F02041F8BC156EC55943696B9D31AF604F2F015DC9C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;

/**
 *
 * @author rs
 */
public class DefectLocationUpdateRequestDTO extends BaseRequestDTO{
    private GDefectLocation defectRecord;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private  boolean isReactivating;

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

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setReactivating(boolean reactivating) {
        isReactivating = reactivating;
    }
}
