// LINT_TAG 3656BC1CBAFE8A133088215AF604BEF3219E04C5A61948642CF24A6357F1E012
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;

/**
 *
 * @author rs
 */
public class DefectCodeUpdateRequestDTO extends BaseRequestDTO{
    private GDefectCodes defectRecord;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private boolean isReactivating;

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

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setReactivating(boolean reactivating) {
        isReactivating = reactivating;
    }
}
