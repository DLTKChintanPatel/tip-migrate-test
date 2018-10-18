// LINT_TAG 74DD479E4DEB17EECBCBCC18AFFAE12FBD3AF6646162AB3B28CA699AE8E93F07
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GFactoryCode;

/**
 *
 * @author rs
 */
public class FactoryCodeUpdateRequestDTO extends BaseRequestDTO{
    private GFactoryCode factoryRecord;
    private boolean isNew;

    public GFactoryCode getFactoryRecord() {
        return factoryRecord;
    }

    public void setFactoryRecord(GFactoryCode factoryRecord) {
        this.factoryRecord = factoryRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
