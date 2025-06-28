// LINT_TAG 9B7D42DDA76B128F544DCD689FB3AD32D9EDF27A6CE1343D06A7B2DD9E444A24
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;

public class ChangeDispositionUpdateResponseDTO extends BaseDTO{
    private CmChangeDisposition changeDispositionRecord;
    
    public CmChangeDisposition getChangeDispositionRecord() {
        return changeDispositionRecord;
    }

    public void setChangeDispositionRecord(CmChangeDisposition changeDispositionRecord) {
        this.changeDispositionRecord = changeDispositionRecord;
    }
}
