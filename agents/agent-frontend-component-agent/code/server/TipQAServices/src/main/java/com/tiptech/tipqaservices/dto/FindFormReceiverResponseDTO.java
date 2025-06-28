/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormReceiverResponseDTO extends BaseDTO{
    
    private List<RiRecord> receiverList;

    private long totalCount;

    public List<RiRecord> getReceiverList() {
        return receiverList;
    }

    public void setReceiverList(List<RiRecord> receiverList) {
        this.receiverList = receiverList;
    }

    public long getTotalCount() { return totalCount; }

    public void setTotalCount(long totalCount) { this.totalCount = totalCount; }
    
}
