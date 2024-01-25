/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class IpNcHistoryResponseDTO extends BaseDTO{
    List<IpRecord> ipRecords;
    List<Nonconform> nonconform;

    public List<IpRecord> getIpRecords() {
        return ipRecords;
    }

    public void setIpRecords(List<IpRecord> ipRecords) {
        this.ipRecords = ipRecords;
    }

    public List<Nonconform> getNonconform() {
        return nonconform;
    }

    public void setNonconform(List<Nonconform> nonconform) {
        this.nonconform = nonconform;
    }
    
}
