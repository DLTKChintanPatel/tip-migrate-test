// LINT_TAG 3D5B61D2E3648A4A440E52C9E8D19EC881884601D1322A1AEADBE1BFB193E322
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GClassCode;

/**
 *
 * @author rs
 */
public class ClassCodeUpdateRequestDTO extends BaseRequestDTO{
    private GClassCode classCode;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private boolean isReactivating;

    public GClassCode getClassCode() {
        return classCode;
    }

    public void setClassCode(GClassCode classCode) {
        this.classCode = classCode;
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
        this.isReactivating = reactivating;
    }
}
