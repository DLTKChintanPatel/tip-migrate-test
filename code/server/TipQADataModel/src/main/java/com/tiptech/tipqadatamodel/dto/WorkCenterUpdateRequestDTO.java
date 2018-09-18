/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkCenter;

/**
 *
 * @author rs
 */
public class WorkCenterUpdateRequestDTO extends BaseRequestDTO{
    private GWorkCenter workRecord;
    private boolean isNew;

    public GWorkCenter getWorkRecord() {
        return workRecord;
    }

    public void setWorkRecord(GWorkCenter workRecord) {
        this.workRecord = workRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
