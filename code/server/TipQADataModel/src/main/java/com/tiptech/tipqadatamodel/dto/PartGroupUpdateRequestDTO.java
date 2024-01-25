// LINT_TAG A6CECD6F673F6D1E4258C89EBF57CBBE3EAF50F5F334117A723428ABA9C33FBF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class PartGroupUpdateRequestDTO extends BaseRequestDTO{
    private boolean isNew;
    private PartGroupDTO partGroupRecord;
    private boolean reactivating;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public PartGroupDTO getPartGroupRecord() {
        return partGroupRecord;
    }

    public void setPartGroupRecord(PartGroupDTO partGroupRecord) {
        this.partGroupRecord = partGroupRecord;
    }

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
