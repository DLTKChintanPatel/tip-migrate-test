// LINT_TAG 92EDCE30C61C71ADD3D3FD3160CE6D60683A67B84FDE3663B6B43DA82922B314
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
public class ChangeDispositionUpdateResponseDTO extends BaseDTO{
    private CmChangeDisposition changeDispositionRecord;
    
    public CmChangeDisposition getChangeDispositionRecord() {
        return changeDispositionRecord;
    }

    public void setChangeDispositionRecord(CmChangeDisposition changeDispositionRecord) {
        this.changeDispositionRecord = changeDispositionRecord;
    }
}
