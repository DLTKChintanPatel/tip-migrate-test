// LINT_TAG 896AF2541FD1A1F099E7E6817001A5604C58E6E59ABDD05F8C50E15138333583
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;

/**
 *
 * @author rs
 */
public class ChangeDispositionUpdateRequestDTO extends BaseRequestDTO{
    private CmChangeDisposition changeDispositionRecord;
    private boolean isNew;
    
    public CmChangeDisposition getChangeDispositionRecord() {
        return changeDispositionRecord;
    }

    public void setChangeDispositionRecord(CmChangeDisposition changeDispositionRecord) {
        this.changeDispositionRecord = changeDispositionRecord;
    }
    
    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
