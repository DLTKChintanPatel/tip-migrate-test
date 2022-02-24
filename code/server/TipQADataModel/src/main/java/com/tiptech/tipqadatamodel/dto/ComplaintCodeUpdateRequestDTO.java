// LINT_TAG CA2C3AECAC3ECCB95296547CE9603436E7603F8A0583F3EA347A0BEE7F76AB54
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;

/**
 *
 * @author rs
 */
public class ComplaintCodeUpdateRequestDTO extends BaseRequestDTO{
    private GComplaintCode complaintRecord;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private boolean isReactivating;

    public GComplaintCode getComplaintRecord() {
        return complaintRecord;
    }

    public void setComplaintRecord(GComplaintCode complaintRecord) {
        this.complaintRecord = complaintRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
