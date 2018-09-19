/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import java.util.List;

/**
 *
 * @author rs
 */
public class ComplaintCodeListResponseDTO extends BaseDTO{
    private List<GComplaintCode> complaintRecordList;

    public List<GComplaintCode> getComplaintRecordList() {
        return complaintRecordList;
    }

    public void setComplaintRecordList(List<GComplaintCode> complaintRecordList) {
        this.complaintRecordList = complaintRecordList;
    }

}
