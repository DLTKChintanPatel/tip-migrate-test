// LINT_TAG E1DAD64AECDE0CF81216879AD3E04FB86EE8960B93FAB157636CEE8CDC618686
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author tab
 */
public class RiTransactUpdateResponseDTO extends BaseDTO {
    private RiTransactDTO riTransactRecord;

    public RiTransactDTO getRiTransactRecord() {
        return riTransactRecord;
    }

    public void setRiTransactRecord(RiTransactDTO riTransactRecord) {
        this.riTransactRecord = riTransactRecord;
    }
}
