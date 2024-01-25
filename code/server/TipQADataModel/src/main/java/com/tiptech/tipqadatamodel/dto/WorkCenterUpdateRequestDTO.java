// LINT_TAG 2532E345230E9DC7928D0957BD9302F598D63F4550BB079F5AA0CD468BDF4FD3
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
    private boolean reactivating;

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

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
