// LINT_TAG 39F28E179378E4E536A24C4987FDAE103C90E08EBBC7413EEA9B6C70DD12766C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDispCodes;

/**
 *
 * @author rs
 */
public class DispositionCodeUpdateRequestDTO extends BaseRequestDTO{
    private GDispCodes dispositionRecord;
    private boolean isNew;

    public GDispCodes getDispositionRecord() {
        return dispositionRecord;
    }

    public void setDispositionRecord(GDispCodes dispositionRecord) {
        this.dispositionRecord = dispositionRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
}
