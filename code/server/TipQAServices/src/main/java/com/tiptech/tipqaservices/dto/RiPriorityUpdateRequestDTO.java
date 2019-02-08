// LINT_TAG 1DC4500D2EFD427487952A76FF1C10A4F64C8BBD085AC747372D133978B64B20
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiPriority;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiPriorityUpdateRequestDTO extends BaseRequestDTO {
    private RiPriority riPriorityRecord;
    private boolean isNew;

    public RiPriority getRiPriorityRecord() {
        return riPriorityRecord;
    }

    public void setRiPriorityRecord(RiPriority riPriorityRecord) {
        this.riPriorityRecord = riPriorityRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    @Override
    public String toString() {
        return "RiPriorityUpdateRequestDTO{" + "riPriorityRecord=" + riPriorityRecord + ", isNew=" + isNew + '}';
    }
    
}
