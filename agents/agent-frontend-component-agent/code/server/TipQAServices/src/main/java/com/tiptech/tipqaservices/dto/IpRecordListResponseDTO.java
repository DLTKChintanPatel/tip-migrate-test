/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class IpRecordListResponseDTO extends BaseDTO{
    private List<IpRecord> ipRecordList;

    public List<IpRecord> getIpRecordList() {
        return ipRecordList;
    }

    public void setIpRecordList(List<IpRecord> ipRecordList) {
        this.ipRecordList = ipRecordList;
    }
    
    
}
