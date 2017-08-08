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
 * @author Anand
 */
public class SiListResponseDTO extends BaseDTO{
    
    private List<RiRecord> siRecords; 

    public List<RiRecord> getSiRecords() {
        return siRecords;
    }

    public void setSiRecords(List<RiRecord> siRecords) {
        this.siRecords = siRecords;
    }
    
}
