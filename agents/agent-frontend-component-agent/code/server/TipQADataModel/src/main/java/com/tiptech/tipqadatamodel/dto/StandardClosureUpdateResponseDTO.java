/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardClosure;

/**
 *
 * @author rs
 */
public class StandardClosureUpdateResponseDTO extends BaseDTO{
    private GStandardClosure closureRecord;

    public GStandardClosure getClosureRecord() {
        return closureRecord;
    }

    public void setClosureRecord(GStandardClosure closureRecord) {
        this.closureRecord = closureRecord;
    }
    
}
