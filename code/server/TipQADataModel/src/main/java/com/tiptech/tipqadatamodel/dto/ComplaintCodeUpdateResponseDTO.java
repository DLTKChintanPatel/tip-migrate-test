/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GComplaintCode;

/**
 *
 * @author rs
 */
public class ComplaintCodeUpdateResponseDTO extends BaseDTO{
    private GComplaintCode complaintRecord;

    public GComplaintCode getComplaintRecord() {
        return complaintRecord;
    }

    public void setComplaintRecord(GComplaintCode complaintRecord) {
        this.complaintRecord = complaintRecord;
    }
}
