// LINT_TAG B80B13CF0C9E9DCF8891EAFDF62F232DAF978C2E3B23D1DF9A08B5563188548F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCommCode;

/**
 *
 * @author rs
 */
public class CommCodeUpdateRequestDTO extends BaseRequestDTO{
    private GCommCode commRecord;
    private boolean isNew;

    public GCommCode getCommRecord() {
        return commRecord;
    }

    public void setCommRecord(GCommCode commRecord) {
        this.commRecord = commRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
