// LINT_TAG D1F0847735C9FF4A435A7E31F929FABA65B4E049915153691CAE8AA4AF930A9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;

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
