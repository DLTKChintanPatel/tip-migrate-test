// LINT_TAG E3D20AFE26A6CA0C1F35261D251466B8B1747204AC4B4982B8C2850253FF7900
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiTransactUpdateRequestDTO extends BaseRequestDTO {
    private RiTransact riTransactRecord;
    private boolean isNew;

    public RiTransact getRiTransactRecord() {
        return riTransactRecord;
    }

    public void setRiTransactRecord(RiTransact riTransactRecord) {
        this.riTransactRecord = riTransactRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
